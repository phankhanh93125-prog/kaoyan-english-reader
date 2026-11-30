import { RADAR_CATEGORY_META, RADAR_RULES } from '../data/radarLexicon'
import type { RadarInfo } from '../types'
import { lemmatizeForPhrase } from './lemmatizer'

export interface ParagraphToken {
  index: number
  text: string
  isWord: boolean
  isSpace: boolean
  radar?: RadarInfo
  rhythmBefore?: boolean
  rhythmAfter?: boolean
}

// Natural boundary words where eyes pause in linear sense-group reading
// Strictly based on natural flow & punctuation — no traditional grammar labels
const CONJUNCTION_BOUNDARIES = new Set([
  'which', 'that', 'who', 'whom', 'whose', 'where', 'when', 'while', 'whereas',
  'although', 'though', 'albeit', 'because', 'since', 'unless', 'until', 'whether',
  'and', 'but', 'or', 'yet', 'nor', 'so', 'however', 'nonetheless', 'nevertheless',
  'therefore', 'thus', 'hence', 'thereby', 'consequently', 'rather', 'instead',
])

const PREPOSITION_BOUNDARIES = new Set([
  'in', 'on', 'at', 'by', 'with', 'without', 'through', 'throughout', 'from',
  'into', 'onto', 'upon', 'under', 'over', 'between', 'among', 'against',
  'toward', 'towards', 'despite', 'beyond', 'within', 'across', 'about',
  'after', 'before', 'during', 'underneath', 'beneath', 'amid', 'alongside',
])

// Pre-sort radar rules longest-first (by word count)
const SORTED_RADAR_RULES = [...RADAR_RULES].sort(
  (a, b) => b.pattern.split(' ').length - a.pattern.split(' ').length
)

const SINGLE_RADAR_MAP = new Map<string, (typeof RADAR_RULES)[number]>()
const MULTI_RADAR_RULES: { words: string[]; rule: (typeof RADAR_RULES)[number] }[] = []

for (const rule of SORTED_RADAR_RULES) {
  const words = rule.pattern.toLowerCase().split(' ')
  if (words.length === 1) {
    if (!SINGLE_RADAR_MAP.has(words[0])) {
      SINGLE_RADAR_MAP.set(words[0], rule)
    }
  } else {
    MULTI_RADAR_RULES.push({ words, rule })
  }
}

/**
 * Tokenizes an English paragraph into words (keeping hyphenated academic terms like
 * "just-in-time" or "short-sighted" intact when appropriate, or simple words),
 * spaces, and punctuation tokens.
 */
export function tokenizeParagraph(text: string): ParagraphToken[] {
  // Split preserving words (including internal apostrophes/hyphens like one’s, short-sighted),
  // whitespace, and punctuation separately.
  const regex = /([A-Za-z]+(?:[-'’][A-Za-z]+)*|\s+|[^A-Za-z\s]+)/g
  const rawParts = text.match(regex) || []

  const tokens: ParagraphToken[] = rawParts.map((part, index) => ({
    index,
    text: part,
    isWord: /^[A-Za-z]/.test(part),
    isSpace: /^\s+$/.test(part),
  }))

  annotateRadar(tokens)
  annotateRhythm(tokens)

  return tokens
}

function annotateRadar(tokens: ParagraphToken[]): void {
  const wordPositions: { tokenIdx: number; lower: string; lemma: string }[] = []
  for (const t of tokens) {
    if (t.isWord) {
      const lower = t.text.toLowerCase().replace(/[’']/g, "'")
      wordPositions.push({
        tokenIdx: t.index,
        lower,
        lemma: lemmatizeForPhrase(lower),
      })
    }
  }

  const claimed = new Set<number>()

  // 1. Multi-word radar expressions first
  for (let i = 0; i < wordPositions.length; i++) {
    if (claimed.has(i)) continue
    for (const { words, rule } of MULTI_RADAR_RULES) {
      if (i + words.length > wordPositions.length) continue

      let matches = true
      for (let k = 0; k < words.length; k++) {
        if (claimed.has(i + k)) {
          matches = false
          break
        }
        const wp = wordPositions[i + k]
        const target = words[k]
        if (wp.lower !== target && wp.lemma !== target) {
          matches = false
          break
        }
        // Don't match across punctuation
        if (k > 0) {
          const prevIdx = wordPositions[i + k - 1].tokenIdx
          const currIdx = wp.tokenIdx
          for (let between = prevIdx + 1; between < currIdx; between++) {
            if (!tokens[between].isSpace) {
              matches = false
              break
            }
          }
          if (!matches) break
        }
      }

      if (matches) {
        const meta = RADAR_CATEGORY_META[rule.category]
        const startTokenIdx = wordPositions[i].tokenIdx
        const endTokenIdx = wordPositions[i + words.length - 1].tokenIdx
        const matchedText = tokens
          .slice(startTokenIdx, endTokenIdx + 1)
          .map((x) => x.text)
          .join('')
        const info: RadarInfo = {
          category: rule.category,
          tag: meta.tag,
          subTag: rule.subTag,
          matchedText,
        }
        for (let k = 0; k < words.length; k++) {
          claimed.add(i + k)
          tokens[wordPositions[i + k].tokenIdx].radar = info
        }
        break
      }
    }
  }

  // 2. Single-word radar markers
  for (let i = 0; i < wordPositions.length; i++) {
    if (claimed.has(i)) continue
    const wp = wordPositions[i]
    const rule = SINGLE_RADAR_MAP.get(wp.lower) || SINGLE_RADAR_MAP.get(wp.lemma)
    if (rule) {
      const meta = RADAR_CATEGORY_META[rule.category]
      tokens[wp.tokenIdx].radar = {
        category: rule.category,
        tag: meta.tag,
        subTag: rule.subTag,
        matchedText: tokens[wp.tokenIdx].text,
      }
    }
  }
}

/**
 * Sense-Group Rhythm Mode:
 * Inserts gentle visual breathing marks (·) purely from punctuation and natural
 * conjunction/preposition spacing so long sentences flow linearly left-to-right.
 * Enforces minimum spacing (at least 4 words since last pause) to keep reading calm.
 */
function annotateRhythm(tokens: ParagraphToken[]): void {
  let wordsSincePause = 0

  for (let i = 0; i < tokens.length; i++) {
    const tok = tokens[i]

    // Reset counter on sentence-ending or major punctuation
    if (!tok.isWord && !tok.isSpace) {
      if (/[.!?;:—–]/.test(tok.text)) {
        wordsSincePause = 0
        continue
      }
      if (tok.text.includes(',')) {
        // Place breathing dot gently after comma if there were enough words before
        if (wordsSincePause >= 3 && i < tokens.length - 2) {
          tok.rhythmAfter = true
        }
        wordsSincePause = 0
        continue
      }
      continue
    }

    if (!tok.isWord) continue

    const lower = tok.text.toLowerCase()

    // Check natural pause BEFORE conjunctions (when phrase so far has >= 4 words)
    if (CONJUNCTION_BOUNDARIES.has(lower) && wordsSincePause >= 4) {
      // Ensure we aren't immediately after a pause or inside "more than / rather than"
      const prevWord = findPrevWord(tokens, i)
      if (!(lower === 'that' && prevWord === 'so') && !(lower === 'or' && wordsSincePause < 5)) {
        tok.rhythmBefore = true
        wordsSincePause = 1
        continue
      }
    }

    // Check natural pause BEFORE prepositions on longer spans (>= 5 words since last pause)
    if (PREPOSITION_BOUNDARIES.has(lower) && wordsSincePause >= 5) {
      // Avoid splitting common verb+prep collocations (e.g. rely on, stem from, account for)
      const prevWord = findPrevWord(tokens, i)
      const tightHeads = new Set([
        'account', 'accounts', 'stem', 'stems', 'stemmed', 'attribute', 'attributed',
        'rely', 'relies', 'hinge', 'hinges', 'depend', 'depends', 'subject', 'prone',
        'vulnerable', 'capable', 'skeptical', 'short', 'odds', 'light', 'terms', 'spite',
        'favor', 'favour', 'virtue', 'expense', 'wake', 'face', 'midst', 'course',
        'basis', 'verge', 'brink', 'result', 'lead', 'leads', 'led', 'give', 'gave',
        'defer', 'defers', 'resort', 'subscribe', 'cope', 'deal', 'engage', 'focus',
        'reconcile', 'locked', 'rooted', 'embedded', 'woven', 'skewed',
      ])
      if (!prevWord || !tightHeads.has(prevWord)) {
        tok.rhythmBefore = true
        wordsSincePause = 1
        continue
      }
    }

    wordsSincePause++
  }
}

function findPrevWord(tokens: ParagraphToken[], idx: number): string | null {
  for (let j = idx - 1; j >= 0; j--) {
    if (tokens[j].isWord) return tokens[j].text.toLowerCase()
    if (!tokens[j].isSpace) return null
  }
  return null
}

/**
 * Extracts the complete sentence containing the clicked token index from a paragraph.
 */
export function extractSentenceAt(tokens: ParagraphToken[], clickedTokenIndex: number): string {
  let start = 0
  for (let i = clickedTokenIndex - 1; i >= 0; i--) {
    const t = tokens[i]
    if (!t.isWord && !t.isSpace && /[.!?]/.test(t.text)) {
      start = i + 1
      break
    }
  }

  let end = tokens.length - 1
  for (let i = clickedTokenIndex + 1; i < tokens.length; i++) {
    const t = tokens[i]
    if (!t.isWord && !t.isSpace && /[.!?]/.test(t.text)) {
      end = i
      break
    }
  }

  return tokens
    .slice(start, end + 1)
    .map((t) => t.text)
    .join('')
    .trim()
}
