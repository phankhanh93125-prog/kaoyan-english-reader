import {
  CURATED_ETYMOLOGY,
  PREFIX_LOOKUP_LIST,
  ROOTS,
  SUFFIX_LOOKUP_LIST,
} from '../data/morphemes'
import type {
  EtymologyResult,
  MorphemeBlock,
  PrefixMorpheme,
  RootMorpheme,
  SuffixMorpheme,
} from '../types'

interface RootVariantEntry {
  variant: string
  root: RootMorpheme
}

// Pre-index all root variants longest-first for high-precision matching
const ROOT_VARIANT_LIST: RootVariantEntry[] = (() => {
  const list: RootVariantEntry[] = []
  for (const r of ROOTS) {
    const seen = new Set<string>()
    for (const v of [r.root, ...r.variants]) {
      const clean = v.toLowerCase().trim()
      if (clean.length >= 2 && !seen.has(clean)) {
        seen.add(clean)
        list.push({ variant: clean, root: r })
      }
    }
  }
  return list.sort((a, b) => b.variant.length - a.variant.length)
})()

interface ParseCandidate {
  prefixes: { text: string; meta: PrefixMorpheme }[]
  root: { text: string; meta: RootMorpheme }
  suffixes: { text: string; meta: SuffixMorpheme }[]
  residueChars: number
  score: number
}

function matchPrefixesAtStart(
  str: string,
  maxCount = 2
): { prefixes: { text: string; meta: PrefixMorpheme }[]; rest: string }[] {
  const results: { prefixes: { text: string; meta: PrefixMorpheme }[]; rest: string }[] = [
    { prefixes: [], rest: str },
  ]
  if (maxCount <= 0 || str.length < 4) return results

  const seenForms = new Set<string>()
  for (const p of PREFIX_LOOKUP_LIST) {
    if (seenForms.has(p.form)) continue
    if (str.startsWith(p.form) && str.length - p.form.length >= 3) {
      seenForms.add(p.form)
      const rest = str.slice(p.form.length)
      results.push({ prefixes: [{ text: p.form, meta: p }], rest })

      // Try a second stacked prefix (e.g. un- + pre- + ced, in- + ad- + vert, re- + con-)
      if (maxCount >= 2 && rest.length >= 5) {
        const seenSecond = new Set<string>()
        for (const p2 of PREFIX_LOOKUP_LIST) {
          if (seenSecond.has(p2.form)) continue
          if (rest.startsWith(p2.form) && rest.length - p2.form.length >= 3) {
            seenSecond.add(p2.form)
            results.push({
              prefixes: [
                { text: p.form, meta: p },
                { text: p2.form, meta: p2 },
              ],
              rest: rest.slice(p2.form.length),
            })
          }
        }
      }
    }
  }
  return results
}

function matchSuffixesAtEnd(
  str: string,
  maxCount = 2
): { suffixes: { text: string; meta: SuffixMorpheme }[]; stem: string }[] {
  const results: { suffixes: { text: string; meta: SuffixMorpheme }[]; stem: string }[] = [
    { suffixes: [], stem: str },
  ]
  if (maxCount <= 0 || str.length < 4) return results

  for (const s of SUFFIX_LOOKUP_LIST) {
    if (str.endsWith(s.form) && str.length - s.form.length >= 2) {
      const stem = str.slice(0, -s.form.length)
      results.push({ suffixes: [{ text: s.form, meta: s }], stem })

      // Try second stacked suffix (e.g., -ive + -ly, -abil + -ity, -at + -ion, -al + -ly)
      if (maxCount >= 2 && stem.length >= 4) {
        for (const s2 of SUFFIX_LOOKUP_LIST) {
          if (stem.endsWith(s2.form) && stem.length - s2.form.length >= 2) {
            results.push({
              suffixes: [
                { text: s2.form, meta: s2 },
                { text: s.form, meta: s },
              ],
              stem: stem.slice(0, -s2.form.length),
            })
          }
        }
      }
    }
  }
  return results
}

/**
 * Local morphological etymology engine:
 * 1. Checks curated Oxford-style overrides for irregular/tricky academic words.
 * 2. Checks family word index for direct root lookup.
 * 3. Runs a scored Prefix(es) + Latin/Greek Root + Suffix(es) segmentation.
 * 4. Produces visual building blocks, dictionary-style evolution narrative, and 2-4 cognate family words.
 */
export function analyzeEtymology(wordInput: string): EtymologyResult | null {
  const word = wordInput.toLowerCase().replace(/[^a-z]/g, '')
  if (word.length < 3) return null

  // 1. Curated high-precision dictionary entry
  if (CURATED_ETYMOLOGY[word]) {
    return CURATED_ETYMOLOGY[word]
  }

  // 2. Algorithmic morphological segmentation
  const prefixSplits = matchPrefixesAtStart(word, 2)
  let best: ParseCandidate | null = null

  for (const pSplit of prefixSplits) {
    const suffixSplits = matchSuffixesAtEnd(pSplit.rest, 2)
    for (const sSplit of suffixSplits) {
      const core = sSplit.stem
      if (core.length < 2) continue

      for (const rv of ROOT_VARIANT_LIST) {
        // Check exact match or clean 1-char connector match (like silent e / linking i/o/a/u)
        const v = rv.variant
        let residue = -1

        if (core === v) {
          residue = 0
        } else if (core === v + 'e' || core + 'e' === v) {
          residue = 0
        } else if (
          v.length >= 3 &&
          core.length <= v.length + 2 &&
          (core.startsWith(v) || core.endsWith(v))
        ) {
          residue = Math.abs(core.length - v.length)
        } else if (
          v.length >= 4 &&
          core.length <= v.length + 3 &&
          core.includes(v)
        ) {
          residue = core.length - v.length
        }

        if (residue < 0) continue

        // Score candidate: reward longer roots, zero residue, known family membership, clean affixes
        let score = v.length * 14 - residue * 10
        if (residue === 0) score += 22
        if (pSplit.prefixes.length > 0) score += 8
        if (sSplit.suffixes.length > 0) score += 8
        if (pSplit.prefixes.length === 2) score -= 3
        if (sSplit.suffixes.length === 2) score -= 2

        // Strong bonus if the word itself appears in this root's cognate family
        const inFamily = rv.root.family.some(
          (f) => f.word.toLowerCase() === word || word.startsWith(f.word.toLowerCase().slice(0, -1))
        )
        if (inFamily) score += 35

        // Penalize very short 2-letter roots unless exact zero residue with affix or in family
        if (v.length === 2 && !inFamily && (residue > 0 || (pSplit.prefixes.length === 0 && sSplit.suffixes.length === 0))) {
          score -= 40
        }

        if (!best || score > best.score) {
          best = {
            prefixes: pSplit.prefixes,
            root: { text: core, meta: rv.root },
            suffixes: sSplit.suffixes,
            residueChars: residue,
            score,
          }
        }
      }
    }
  }

  // Require a credible minimum score to avoid forced/nonsensical splits
  if (best && best.score >= 38) {
    const blocks: MorphemeBlock[] = []

    for (const p of best.prefixes) {
      blocks.push({
        type: 'prefix',
        text: `${p.text}-`,
        label: `${p.meta.category}前缀`,
        detail: `${p.meta.meaning}（${p.meta.sense}）`,
      })
    }

    blocks.push({
      type: 'root',
      text: best.root.text,
      label: `${best.root.meta.origin}词根 ${best.root.meta.root}`,
      detail: best.root.meta.imagery,
      origin: best.root.meta.origin,
    })

    for (const s of best.suffixes) {
      blocks.push({
        type: 'suffix',
        text: `-${s.text}`,
        label: s.meta.posResult,
        detail: s.meta.shift,
      })
    }

    // Build concise dictionary-style semantic evolution narrative
    const partsNarrative: string[] = []
    if (best.prefixes.length > 0) {
      partsNarrative.push(
        best.prefixes.map((p) => `${p.text}-（${p.meta.meaning}）`).join(' + ')
      )
    }
    partsNarrative.push(`词根 ${best.root.meta.root}（${best.root.meta.imagery}）`)
    if (best.suffixes.length > 0) {
      partsNarrative.push(
        best.suffixes.map((s) => `-${s.text}（${s.meta.posResult}）`).join(' + ')
      )
    }

    const evolution = `${partsNarrative.join(' + ')} → ${best.root.meta.evolution}。`

    // Filter out exact same word from family list so user sees 2-4 sibling family words
    const family = best.root.meta.family
      .filter((f) => f.word.toLowerCase() !== word)
      .slice(0, 4)

    return {
      word,
      blocks,
      evolution,
      family: family.length > 0 ? family : best.root.meta.family.slice(0, 4),
    }
  }

  // 3. Fallback: if a clean prefix + productive stem or productive stem + suffix exists (even without Latin root in table)
  const fallbackBlocks: MorphemeBlock[] = []
  let working = word
  let foundPrefix: PrefixMorpheme | null = null
  let foundSuffix: SuffixMorpheme | null = null

  for (const p of PREFIX_LOOKUP_LIST) {
    if (p.form.length >= 2 && working.startsWith(p.form) && working.length - p.form.length >= 4) {
      foundPrefix = p
      working = working.slice(p.form.length)
      break
    }
  }
  for (const s of SUFFIX_LOOKUP_LIST) {
    if (s.form.length >= 2 && working.endsWith(s.form) && working.length - s.form.length >= 3) {
      foundSuffix = s
      working = working.slice(0, -s.form.length)
      break
    }
  }

  if ((foundPrefix || foundSuffix) && working.length >= 3) {
    if (foundPrefix) {
      fallbackBlocks.push({
        type: 'prefix',
        text: `${foundPrefix.form}-`,
        label: `${foundPrefix.category}前缀`,
        detail: `${foundPrefix.meaning}（${foundPrefix.sense}）`,
      })
    }
    fallbackBlocks.push({
      type: 'root',
      text: working,
      label: '核心词干',
      detail: '承载该词的基本意象与核心语义',
    })
    if (foundSuffix) {
      fallbackBlocks.push({
        type: 'suffix',
        text: `-${foundSuffix.form}`,
        label: foundSuffix.posResult,
        detail: foundSuffix.shift,
      })
    }

    const summaryPieces = [
      foundPrefix ? `${foundPrefix.form}-（${foundPrefix.meaning}）` : null,
      `词干 ${working}`,
      foundSuffix ? `-${foundSuffix.form}（${foundSuffix.shift}）` : null,
    ].filter(Boolean)

    return {
      word,
      blocks: fallbackBlocks,
      evolution: `由 ${summaryPieces.join(' + ')} 组合构成，顺着前后缀的方向与性质转变即可直觉推知词义。`,
      family: [],
    }
  }

  return null
}
