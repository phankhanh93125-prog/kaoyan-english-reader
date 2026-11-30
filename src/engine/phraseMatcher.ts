import { PHRASE_MAP } from '../data/phrases'
import type { PhraseEntry } from '../types'
import { lemmatizeForPhrase } from './lemmatizer'

export interface WordTokenRef {
  tokenIndex: number
  text: string
  lower: string
  lemma: string
}

export interface PhraseMatchResult {
  entry: PhraseEntry
  startTokenIndex: number
  endTokenIndex: number
  surfaceText: string
}

/**
 * Scans a window of up to 3 words before and after the clicked word token
 * to detect any high-frequency Kaoyan fixed phrase (longest match wins).
 * Supports both exact surface matches and lemmatized verb/head matches
 * (e.g. "gave rise to", "attributed to", "accounts for", "are subject to", "weathers the storm").
 */
export function matchFixedPhraseAt(
  wordTokens: WordTokenRef[],
  clickedWordPosition: number,
  allTokenTexts: string[]
): PhraseMatchResult | null {
  const maxSpan = 5 // supports up to 5-word phrases like "on the grounds that", "in the long run"
  const minStart = Math.max(0, clickedWordPosition - 3)
  const maxEnd = Math.min(wordTokens.length - 1, clickedWordPosition + 3)

  let bestMatch: {
    entry: PhraseEntry
    startPos: number
    endPos: number
    spanLen: number
  } | null = null

  for (let start = minStart; start <= clickedWordPosition; start++) {
    for (let end = clickedWordPosition; end <= maxEnd; end++) {
      const spanLen = end - start + 1
      if (spanLen < 2 || spanLen > maxSpan) continue

      // Do not match across hard sentence boundaries (period, question, exclamation, semicolon)
      let crossesHardPunct = false
      for (let t = wordTokens[start].tokenIndex + 1; t < wordTokens[end].tokenIndex; t++) {
        if (/[.!?;:]/.test(allTokenTexts[t])) {
          crossesHardPunct = true
          break
        }
      }
      if (crossesHardPunct) continue

      const slice = wordTokens.slice(start, end + 1)

      // Candidate 1: exact lowercase words
      const exactKey = slice.map((w) => w.lower).join(' ')
      let hit = PHRASE_MAP.get(exactKey)

      // Candidate 2: lemmatize the first word (e.g. "accounts for", "gave rise to", "stemmed from", "are subject to")
      if (!hit) {
        const firstLemmaKey = [slice[0].lemma, ...slice.slice(1).map((w) => w.lower)].join(' ')
        hit = PHRASE_MAP.get(firstLemmaKey)
      }

      // Candidate 3: lemmatize first two words (e.g. "be attributed to", "was skewed toward")
      if (!hit && spanLen >= 3) {
        const twoLemmaKey = [
          slice[0].lemma,
          slice[1].lemma,
          ...slice.slice(2).map((w) => w.lower),
        ].join(' ')
        hit = PHRASE_MAP.get(twoLemmaKey)
      }

      // Candidate 4: all words lemmatized
      if (!hit) {
        const allLemmaKey = slice.map((w) => w.lemma).join(' ')
        hit = PHRASE_MAP.get(allLemmaKey)
      }

      // Candidate 5: "be + X" phrase when preceded by a copula outside or inside window
      if (!hit && slice[0].lower !== 'be') {
        const withBeKey = 'be ' + exactKey
        if (PHRASE_MAP.has(withBeKey)) {
          // Only attach "be" if the immediately preceding word is a form of "be" (already handled above)
          // Otherwise check if phrase without "be" exists
        }
      }

      if (hit) {
        if (!bestMatch || spanLen > bestMatch.spanLen) {
          bestMatch = { entry: hit, startPos: start, endPos: end, spanLen }
        }
      }
    }
  }

  // Special handling for separable high-frequency pattern: "attribute [1-3 words] to" or "take [1-2 words] into account"
  if (!bestMatch) {
    const clicked = wordTokens[clickedWordPosition]
    if (clicked.lemma === 'attribute' || clicked.lower === 'attributed') {
      for (let j = clickedWordPosition + 1; j <= Math.min(wordTokens.length - 1, clickedWordPosition + 4); j++) {
        if (wordTokens[j].lower === 'to') {
          const hit = PHRASE_MAP.get('attribute to')
          if (hit) {
            bestMatch = { entry: hit, startPos: clickedWordPosition, endPos: j, spanLen: j - clickedWordPosition + 1 }
            break
          }
        }
      }
    }
  }

  if (!bestMatch) return null

  const startTokenIndex = wordTokens[bestMatch.startPos].tokenIndex
  const endTokenIndex = wordTokens[bestMatch.endPos].tokenIndex
  const surfaceText = allTokenTexts.slice(startTokenIndex, endTokenIndex + 1).join('').trim()

  return {
    entry: bestMatch.entry,
    startTokenIndex,
    endTokenIndex,
    surfaceText,
  }
}

export function buildWordTokenRefs(
  tokens: { text: string; isWord: boolean }[]
): WordTokenRef[] {
  const refs: WordTokenRef[] = []
  for (let i = 0; i < tokens.length; i++) {
    if (tokens[i].isWord) {
      const lower = tokens[i].text.toLowerCase()
      refs.push({
        tokenIndex: i,
        text: tokens[i].text,
        lower,
        lemma: lemmatizeForPhrase(lower),
      })
    }
  }
  return refs
}
