import { KAOYAN_LEXICON } from '../data/lexicon'

// 160+ irregular verbs, nouns, and adjectives for accurate lightweight lemmatization
const IRREGULAR_MAP: Record<string, string> = {
  // Irregular verbs
  am: 'be',
  is: 'be',
  are: 'be',
  was: 'be',
  were: 'be',
  been: 'be',
  being: 'be',
  went: 'go',
  gone: 'go',
  sought: 'seek',
  led: 'lead',
  drawn: 'draw',
  drew: 'draw',
  bound: 'bind',
  arose: 'arise',
  arisen: 'arise',
  awoke: 'awake',
  awoken: 'awake',
  bore: 'bear',
  borne: 'bear',
  born: 'bear',
  beaten: 'beat',
  became: 'become',
  began: 'begin',
  begun: 'begin',
  bent: 'bend',
  bade: 'bid',
  bidden: 'bid',
  bit: 'bite',
  bitten: 'bite',
  bled: 'bleed',
  blew: 'blow',
  blown: 'blow',
  broke: 'break',
  broken: 'break',
  bred: 'breed',
  brought: 'bring',
  built: 'build',
  burnt: 'burn',
  bought: 'buy',
  caught: 'catch',
  chose: 'choose',
  chosen: 'choose',
  clung: 'cling',
  came: 'come',
  crept: 'creep',
  dealt: 'deal',
  dug: 'dig',
  did: 'do',
  done: 'do',
  does: 'do',
  dreamt: 'dream',
  drank: 'drink',
  drunk: 'drink',
  drove: 'drive',
  driven: 'drive',
  ate: 'eat',
  eaten: 'eat',
  fell: 'fall',
  fallen: 'fall',
  fed: 'feed',
  felt: 'feel',
  fought: 'fight',
  found: 'find',
  fled: 'flee',
  flung: 'fling',
  flew: 'fly',
  flown: 'fly',
  forbade: 'forbid',
  forbidden: 'forbid',
  forwent: 'forgo',
  forgone: 'forgo',
  forgot: 'forget',
  forgotten: 'forget',
  forgave: 'forgive',
  forgiven: 'forgive',
  froze: 'freeze',
  frozen: 'freeze',
  got: 'get',
  gotten: 'get',
  gave: 'give',
  given: 'give',
  grew: 'grow',
  grown: 'grow',
  hung: 'hang',
  had: 'have',
  has: 'have',
  heard: 'hear',
  hid: 'hide',
  hidden: 'hide',
  held: 'hold',
  kept: 'keep',
  knelt: 'kneel',
  knew: 'know',
  known: 'know',
  laid: 'lay',
  leant: 'lean',
  leapt: 'leap',
  learnt: 'learn',
  left: 'leave',
  lent: 'lend',
  lain: 'lie',
  lit: 'light',
  lost: 'lose',
  made: 'make',
  meant: 'mean',
  met: 'meet',
  misled: 'mislead',
  mistook: 'mistake',
  mistaken: 'mistake',
  overcame: 'overcome',
  overdid: 'overdo',
  overdone: 'overdo',
  overran: 'overrun',
  oversaw: 'oversee',
  overseen: 'oversee',
  overtook: 'overtake',
  overtaken: 'overtake',
  overthrew: 'overthrow',
  overthrown: 'overthrow',
  paid: 'pay',
  proven: 'prove',
  ran: 'run',
  rode: 'ride',
  ridden: 'ride',
  rang: 'ring',
  rung: 'ring',
  rose: 'rise',
  risen: 'rise',
  said: 'say',
  saw: 'see',
  seen: 'see',
  sold: 'sell',
  sent: 'send',
  shook: 'shake',
  shaken: 'shake',
  shone: 'shine',
  shot: 'shoot',
  shown: 'show',
  shrank: 'shrink',
  shrunk: 'shrink',
  sang: 'sing',
  sung: 'sing',
  sank: 'sink',
  sunk: 'sink',
  sat: 'sit',
  slept: 'sleep',
  slid: 'slide',
  slung: 'sling',
  slit: 'slit',
  spoke: 'speak',
  spoken: 'speak',
  sped: 'speed',
  spent: 'spend',
  spun: 'spin',
  sprang: 'spring',
  sprung: 'spring',
  stood: 'stand',
  stole: 'steal',
  stolen: 'steal',
  stuck: 'stick',
  stung: 'sting',
  strode: 'stride',
  struck: 'strike',
  stricken: 'strike',
  strung: 'string',
  strove: 'strive',
  striven: 'strive',
  swore: 'swear',
  sworn: 'swear',
  swept: 'sweep',
  swollen: 'swell',
  swam: 'swim',
  swum: 'swim',
  swung: 'swing',
  took: 'take',
  taken: 'take',
  taught: 'teach',
  tore: 'tear',
  torn: 'tear',
  told: 'tell',
  thought: 'think',
  threw: 'throw',
  thrown: 'throw',
  trod: 'tread',
  trodden: 'tread',
  understood: 'understand',
  undertook: 'undertake',
  undertaken: 'undertake',
  underwent: 'undergo',
  undergone: 'undergo',
  underwrote: 'underwrite',
  underwritten: 'underwrite',
  undid: 'undo',
  undone: 'undo',
  upheld: 'uphold',
  woke: 'wake',
  woken: 'wake',
  wore: 'wear',
  worn: 'wear',
  wove: 'weave',
  woven: 'weave',
  wept: 'weep',
  won: 'win',
  wound: 'wind',
  withdrew: 'withdraw',
  withdrawn: 'withdraw',
  withheld: 'withhold',
  withstood: 'withstand',
  wrought: 'work',
  wrote: 'write',
  written: 'write',

  // Irregular nouns & comparative forms
  phenomena: 'phenomenon',
  criteria: 'criterion',
  analyses: 'analysis',
  crises: 'crisis',
  hypotheses: 'hypothesis',
  theses: 'thesis',
  bases: 'basis',
  diagnoses: 'diagnosis',
  indices: 'index',
  matrices: 'matrix',
  stimuli: 'stimulus',
  strata: 'stratum',
  millennia: 'millennium',
  media: 'medium',
  children: 'child',
  men: 'man',
  women: 'woman',
  feet: 'foot',
  teeth: 'tooth',
  lives: 'life',
  leaves: 'leaf',
  shelves: 'shelf',
  halves: 'half',
  thieves: 'thief',
  wolves: 'wolf',
  better: 'good',
  best: 'good',
  worse: 'bad',
  worst: 'bad',
  further: 'far',
  farther: 'far',
}

// Words that end in -s/-ed/-ing/-ly/-er but are base forms themselves
const PROTECTED_WORDS = new Set([
  'series', 'species', 'means', 'news', 'lens', 'bias', 'focus', 'status', 'crisis',
  'basis', 'thesis', 'analysis', 'diagnosis', 'emphasis', 'hypothesis', 'consensus',
  'stimulus', 'apparatus', 'campus', 'virus', 'surplus', 'bonus', 'minus', 'plus',
  'chaos', 'ethos', 'business', 'witness', 'harmless', 'helpless', 'endless', 'careless',
  'useless', 'countless', 'relentless', 'effortless', 'seamless', 'frictionless',
  'only', 'early', 'likely', 'unlikely', 'friendly', 'lovely', 'lonely', 'daily',
  'weekly', 'monthly', 'yearly', 'quarterly', 'timely', 'untimely', 'costly', 'deadly',
  'elderly', 'orderly', 'unruly', 'supply', 'rely', 'apply', 'comply', 'imply', 'reply',
  'ally', 'tally', 'rally', 'bully', 'fully', 'wholly', 'holy', 'ugly', 'silly',
  'bring', 'king', 'ring', 'sing', 'spring', 'string', 'swing', 'thing', 'wing',
  'cling', 'fling', 'sling', 'sting', 'wring', 'during', 'ceiling', 'morning', 'evening',
  'meaning', 'feeling', 'building', 'finding', 'funding', 'housing', 'bearing', 'hearing',
  'reading', 'writing', 'setting', 'warning', 'wedding', 'ruling', 'standing', 'training',
  'red', 'bed', 'fed', 'led', 'shed', 'wed', 'need', 'seed', 'feed', 'heed', 'weed',
  'speed', 'breed', 'creed', 'greed', 'bleed', 'fled', 'pled', 'sacred', 'wicked',
  'naked', 'ragged', 'rugged', 'crooked', 'learned', 'aged', 'beloved', 'alleged',
  'flawed', 'skewed', 'entrenched', 'unprecedented', 'unwarranted', 'unfounded', 'unwanted',
  'unstructured', 'unmediated', 'unhurried', 'misguided', 'shortsighted', 'detached',
  'detailed', 'determined', 'distinguished', 'skilled', 'sustained', 'unified', 'varied',
  'after', 'under', 'over', 'never', 'ever', 'other', 'either', 'neither', 'whether',
  'rather', 'further', 'better', 'matter', 'letter', 'water', 'paper', 'power', 'order',
  'offer', 'suffer', 'differ', 'prefer', 'refer', 'defer', 'confer', 'transfer', 'enter',
  'center', 'filter', 'foster', 'gather', 'hinder', 'linger', 'master', 'member', 'number',
  'render', 'shatter', 'shelter', 'shudder', 'stagger', 'trigger', 'wander', 'weather',
  'wither', 'wonder', 'arbiter', 'buffer', 'corner', 'counter', 'danger', 'driver',
  'factor', 'leader', 'manner', 'member', 'mirror', 'sector', 'sensor', 'speaker',
  'worker', 'writer',
])

const VOWELS = new Set(['a', 'e', 'i', 'o', 'u'])

function isConsonant(ch: string): boolean {
  return /[a-z]/.test(ch) && !VOWELS.has(ch)
}

function isKnown(candidate: string): boolean {
  return candidate.length >= 2 && KAOYAN_LEXICON.has(candidate)
}

/**
 * Lightweight local rule-based lemmatizer for English words.
 * Preserves valid headwords present in KAOYAN_LEXICON unless they are clear inflections
 * not listed independently, and handles -ies/-ied, -es/-s, -ed, -ing, -ly, and 160+ irregulars.
 */
export function lemmatizeWord(rawWord: string): string {
  const w = rawWord.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '')
  if (!w || w.length <= 2) return w

  // 1. Direct irregular lookup first
  if (IRREGULAR_MAP[w]) return IRREGULAR_MAP[w]

  // 2. Protected base forms stay untouched
  if (PROTECTED_WORDS.has(w)) return w

  // 3. If exact word is in lexicon and NOT a regular plural/inflection that obscures a root, keep it
  // (e.g. 'findings' -> 'finding' or 'algorithms' -> 'algorithm', 'attributed' -> 'attribute')
  if (isKnown(w)) return w

  // 4. Handle -ies / -ied -> -y (e.g. inequities -> inequity, studied -> study)
  if (w.endsWith('ies') && w.length > 4) {
    const base = w.slice(0, -3) + 'y'
    if (isKnown(base)) return base
    return base
  }
  if (w.endsWith('ied') && w.length > 4) {
    const base = w.slice(0, -3) + 'y'
    if (isKnown(base)) return base
    return base
  }

  // 5. Handle -ing (making -> make, running -> run, tying -> tie, eliminating -> eliminate)
  if (w.endsWith('ing') && w.length > 5) {
    const stem = w.slice(0, -3)
    if (w.endsWith('ying')) {
      const ieBase = w.slice(0, -4) + 'ie'
      if (isKnown(ieBase)) return ieBase
    }
    // Doubled final consonant: stopping -> stop, planning -> plan
    if (
      stem.length >= 3 &&
      stem[stem.length - 1] === stem[stem.length - 2] &&
      isConsonant(stem[stem.length - 1])
    ) {
      const undoubled = stem.slice(0, -1)
      if (isKnown(undoubled)) return undoubled
    }
    if (isKnown(stem + 'e')) return stem + 'e'
    if (isKnown(stem)) return stem
    // Heuristic fallback if not in local lexicon
    if (
      stem.length >= 3 &&
      stem[stem.length - 1] === stem[stem.length - 2] &&
      isConsonant(stem[stem.length - 1]) &&
      !['l', 's', 'z'].includes(stem[stem.length - 1])
    ) {
      return stem.slice(0, -1)
    }
    if (/(at|iz|is|iv|ur|or|er|ac|ic|uc|od|ud|id|ag|eg|ig|og|ug|ak|ek|ik|ok|uk|al|el|il|ol|ul|am|em|im|om|um|an|en|in|on|un|ap|ep|ip|op|up|ar|ir|as|es|is|os|us|av|ev|iv|ov|uv)$/.test(stem) && stem.length >= 3) {
      return stem + 'e'
    }
    return stem
  }

  // 6. Handle -ed (attributed -> attribute, stopped -> stop, codifed -> codify)
  if (w.endsWith('ed') && w.length > 4) {
    const stem = w.slice(0, -2)
    // Doubled consonant: stopped -> stop, occurred -> occur
    if (
      stem.length >= 3 &&
      stem[stem.length - 1] === stem[stem.length - 2] &&
      isConsonant(stem[stem.length - 1])
    ) {
      const undoubled = stem.slice(0, -1)
      if (isKnown(undoubled)) return undoubled
    }
    if (isKnown(stem + 'e')) return stem + 'e'
    if (isKnown(stem)) return stem
    // Heuristic fallback
    if (
      stem.length >= 3 &&
      stem[stem.length - 1] === stem[stem.length - 2] &&
      isConsonant(stem[stem.length - 1]) &&
      !['l', 's', 'z'].includes(stem[stem.length - 1])
    ) {
      return stem.slice(0, -1)
    }
    if (w.endsWith('ated') || w.endsWith('ized') || w.endsWith('ised') || w.endsWith('ured') || w.endsWith('uted') || w.endsWith('ived') || w.endsWith('aced') || w.endsWith('iced') || w.endsWith('osed') || w.endsWith('used') || w.endsWith('ised')) {
      return stem + 'e'
    }
    return stem
  }

  // 7. Handle -ly (effectively -> effective, easily -> easy, simply -> simple, dramatically -> dramatic)
  if (w.endsWith('ly') && w.length > 4) {
    if (w.endsWith('ally') && w.length > 6) {
      const icBase = w.slice(0, -4) + 'ic'
      if (isKnown(icBase)) return icBase
      const alBase = w.slice(0, -2)
      if (isKnown(alBase)) return alBase
    }
    if (w.endsWith('ily') && w.length > 5) {
      const yBase = w.slice(0, -3) + 'y'
      if (isKnown(yBase)) return yBase
    }
    if (w.endsWith('bly') || w.endsWith('ply') || w.endsWith('tly')) {
      const leBase = w.slice(0, -1) + 'e'
      if (isKnown(leBase)) return leBase
    }
    const base = w.slice(0, -2)
    if (isKnown(base)) return base
    if (isKnown(base + 'e')) return base + 'e'
  }

  // 8. Handle -es / -s plurals and 3rd person singular
  if (w.endsWith('ves') && w.length > 4) {
    const fBase = w.slice(0, -3) + 'f'
    const feBase = w.slice(0, -3) + 'fe'
    if (isKnown(feBase)) return feBase
    if (isKnown(fBase)) return fBase
  }
  if (w.endsWith('es') && w.length > 4) {
    const withoutEs = w.slice(0, -2)
    const withoutS = w.slice(0, -1)
    if (isKnown(withoutS)) return withoutS
    if (isKnown(withoutEs)) return withoutEs
    if (/(s|x|z|ch|sh)$/.test(withoutEs)) return withoutEs
    return withoutS
  }
  if (w.endsWith('s') && !w.endsWith('ss') && !w.endsWith('us') && !w.endsWith('is') && w.length > 3) {
    const withoutS = w.slice(0, -1)
    if (isKnown(withoutS)) return withoutS
    return withoutS
  }

  // 9. Handle comparative/superlative -er / -est
  if (w.endsWith('iest') && w.length > 5) {
    const base = w.slice(0, -4) + 'y'
    if (isKnown(base)) return base
  }
  if (w.endsWith('ier') && w.length > 4) {
    const base = w.slice(0, -3) + 'y'
    if (isKnown(base)) return base
  }
  if (w.endsWith('est') && w.length > 5) {
    const base = w.slice(0, -3)
    if (isKnown(base)) return base
    if (isKnown(base + 'e')) return base + 'e'
  }
  if (w.endsWith('er') && w.length > 4) {
    const base = w.slice(0, -2)
    if (isKnown(base)) return base
    if (isKnown(base + 'e')) return base + 'e'
  }

  return w
}

/**
 * Lighter verb/headword normalization specifically for matching fixed phrases
 * (e.g., "accounts" -> "account", "gave" -> "give", "are" -> "be", "attributed" -> "attribute").
 */
export function lemmatizeForPhrase(rawWord: string): string {
  const lower = rawWord.toLowerCase().replace(/^[^a-z]+|[^a-z]+$/g, '')
  if (!lower) return ''
  if (IRREGULAR_MAP[lower]) return IRREGULAR_MAP[lower]
  if (lower.endsWith('ies') && lower.length > 4) return lower.slice(0, -3) + 'y'
  if (lower.endsWith('ied') && lower.length > 4) return lower.slice(0, -3) + 'y'
  if (lower.endsWith('ing') && lower.length > 5) {
    const stem = lower.slice(0, -3)
    if (isKnown(stem + 'e')) return stem + 'e'
    if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2] && isKnown(stem.slice(0, -1))) {
      return stem.slice(0, -1)
    }
    if (isKnown(stem)) return stem
  }
  if (lower.endsWith('ed') && lower.length > 4) {
    const stem = lower.slice(0, -2)
    if (isKnown(stem + 'e')) return stem + 'e'
    if (stem.length >= 3 && stem[stem.length - 1] === stem[stem.length - 2] && isKnown(stem.slice(0, -1))) {
      return stem.slice(0, -1)
    }
    if (isKnown(stem)) return stem
  }
  if (lower.endsWith('es') && lower.length > 4) {
    if (isKnown(lower.slice(0, -1))) return lower.slice(0, -1)
    if (isKnown(lower.slice(0, -2))) return lower.slice(0, -2)
  }
  if (lower.endsWith('s') && !lower.endsWith('ss') && lower.length > 3) {
    const noS = lower.slice(0, -1)
    if (isKnown(noS)) return noS
  }
  return lower
}
