import type { LocalLexiconEntry } from '../../types'
import { LEXICON_PART_1 } from './part1'
import { LEXICON_PART_2 } from './part2'
import { LEXICON_PART_3 } from './part3'
import { LEXICON_PART_4 } from './part4'

function parseLexicon(rawChunks: string[]): Map<string, LocalLexiconEntry> {
  const map = new Map<string, LocalLexiconEntry>()
  for (const chunk of rawChunks) {
    const lines = chunk.split('\n')
    for (const rawLine of lines) {
      const line = rawLine.trim()
      if (!line) continue
      const parts = line.split('|')
      const word = (parts[0] || '').trim().toLowerCase()
      const zh = (parts[1] || '').trim()
      if (!word || !zh) continue
      const secondaryZh = (parts[2] || '').trim() || undefined
      const synRaw = (parts[3] || '').trim()
      const simpleSynonyms = synRaw
        ? synRaw
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : undefined
      map.set(word, {
        word,
        zh,
        secondaryZh,
        simpleSynonyms,
      })
    }
  }
  return map
}

export const KAOYAN_LEXICON: Map<string, LocalLexiconEntry> = parseLexicon([
  LEXICON_PART_1,
  LEXICON_PART_2,
  LEXICON_PART_3,
  LEXICON_PART_4,
])
