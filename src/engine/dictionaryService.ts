import { KAOYAN_LEXICON } from '../data/lexicon'
import type { ApiDefinitionItem, LocalLexiconEntry } from '../types'
import { lemmatizeWord } from './lemmatizer'

export interface RemoteDictData {
  phonetic?: string
  audioUrl?: string
  definitions: ApiDefinitionItem[]
  simpleSynonyms: string[]
  offline: boolean
}

const memoryCache = new Map<string, RemoteDictData>()

interface FreeDictEntry {
  word?: string
  phonetic?: string
  phonetics?: { text?: string; audio?: string }[]
  meanings?: {
    partOfSpeech?: string
    definitions?: { definition?: string; example?: string }[]
  }[]
}

interface DatamuseWord {
  word: string
  score?: number
}

async function fetchWithTimeout(url: string, timeoutMs = 4500): Promise<Response> {
  const controller = new AbortController()
  const id = window.setTimeout(() => controller.abort(), timeoutMs)
  try {
    return await fetch(url, { signal: controller.signal })
  } finally {
    window.clearTimeout(id)
  }
}

export function lookupLocalLexicon(word: string): {
  lemma: string
  entry?: LocalLexiconEntry
} {
  const clean = word.toLowerCase().replace(/[^a-z-]/g, '')
  const direct = KAOYAN_LEXICON.get(clean)
  const lemma = lemmatizeWord(clean)
  if (direct) {
    return { lemma, entry: direct }
  }
  const lemmaEntry = KAOYAN_LEXICON.get(lemma)
  return { lemma, entry: lemmaEntry }
}

/**
 * Calls Free Dictionary API and Datamuse API in parallel.
 * Always falls back gracefully when offline or rate-limited.
 */
export async function fetchRemoteDictionary(word: string): Promise<RemoteDictData> {
  const key = word.toLowerCase().trim()
  if (!key) {
    return { definitions: [], simpleSynonyms: [], offline: false }
  }
  const cached = memoryCache.get(key)
  if (cached) return cached

  const dictUrl = `https://api.dictionaryapi.dev/api/v2/entries/en/${encodeURIComponent(key)}`
  const datamuseUrl = `https://api.datamuse.com/words?ml=${encodeURIComponent(key)}&max=8`

  const [dictRes, synRes] = await Promise.allSettled([
    fetchWithTimeout(dictUrl, 4500).then((r) => (r.ok ? r.json() : null)),
    fetchWithTimeout(datamuseUrl, 4000).then((r) => (r.ok ? r.json() : null)),
  ])

  let phonetic: string | undefined
  let audioUrl: string | undefined
  const definitions: ApiDefinitionItem[] = []
  let dictFailed = false

  if (dictRes.status === 'fulfilled' && Array.isArray(dictRes.value)) {
    const entries = dictRes.value as FreeDictEntry[]
    const first = entries[0]
    if (first) {
      phonetic =
        first.phonetic ||
        first.phonetics?.find((p) => p.text && p.text.trim())?.text
      audioUrl = first.phonetics?.find((p) => p.audio && p.audio.trim())?.audio

      for (const meaning of first.meanings || []) {
        if (!meaning.partOfSpeech || !meaning.definitions?.length) continue
        definitions.push({
          partOfSpeech: meaning.partOfSpeech,
          definitions: meaning.definitions
            .filter((d) => d.definition)
            .slice(0, 2)
            .map((d) => ({
              definition: d.definition!,
              example: d.example,
            })),
        })
      }
    }
  } else if (dictRes.status === 'rejected') {
    dictFailed = true
  }

  let simpleSynonyms: string[] = []
  let synFailed = false
  if (synRes.status === 'fulfilled' && Array.isArray(synRes.value)) {
    const raw = synRes.value as DatamuseWord[]
    simpleSynonyms = raw
      .map((item) => item.word?.trim().toLowerCase())
      .filter(
        (w): w is string =>
          Boolean(w) &&
          w !== key &&
          w.length <= 16 &&
          /^[a-z\s-]+$/.test(w)
      )
      .slice(0, 5)
  } else if (synRes.status === 'rejected') {
    synFailed = true
  }

  const result: RemoteDictData = {
    phonetic,
    audioUrl,
    definitions: definitions.slice(0, 3),
    simpleSynonyms,
    offline: dictFailed && synFailed,
  }

  if (!result.offline) {
    memoryCache.set(key, result)
  }

  return result
}
