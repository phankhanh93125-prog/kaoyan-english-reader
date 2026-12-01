export type ArticleSource = 'curated' | 'feed' | 'guardian' | 'imported'

export type FeedTopic = 'all' | 'technology' | 'business' | 'environment' | 'education'

export type ArticleCategory =
  | '科技伦理'
  | '科技前沿'
  | '商业经济'
  | '社会心理'
  | '社会教育'
  | '环境科学'
  | '外刊速递'
  | '自定义导入'

export interface ArticleParagraph {
  id: string
  en: string
  zh?: string
}

export interface Article {
  id: string
  title: string
  subtitle?: string
  source: ArticleSource
  sourceName: string
  category: ArticleCategory | string
  date: string
  url?: string
  wordCount: number
  readMinutes: number
  savedAt?: number
  paragraphs: ArticleParagraph[]
}

export interface PhraseEntry {
  phrase: string
  zh: string
  en: string
  note?: string
  examTag?: string
}

export interface PrefixMorpheme {
  form: string
  variants?: string[]
  category: '方向' | '否定' | '程度' | '空间' | '时间' | '数量' | '关系'
  meaning: string
  sense: string
}

export interface RootFamilyWord {
  word: string
  pos: string
  zh: string
}

export interface RootMorpheme {
  root: string
  variants: string[]
  origin: '拉丁语' | '希腊语' | '古法语/拉丁语'
  imagery: string
  evolution: string
  family: RootFamilyWord[]
}

export interface SuffixMorpheme {
  form: string
  variants?: string[]
  posResult: string
  shift: string
}

export interface MorphemeBlock {
  type: 'prefix' | 'root' | 'suffix'
  text: string
  label: string
  detail: string
  origin?: string
}

export interface EtymologyResult {
  word: string
  blocks: MorphemeBlock[]
  evolution: string
  family: RootFamilyWord[]
  isCurated?: boolean
}

export interface LocalLexiconEntry {
  word: string
  pos?: string
  zh: string
  secondaryZh?: string // 熟词僻义
  simpleSynonyms?: string[]
}

export interface ApiDefinitionItem {
  partOfSpeech: string
  definitions: {
    definition: string
    example?: string
  }[]
}

export type RadarCategory = 'contrast' | 'boundary' | 'attitude' | 'causality'

export interface RadarInfo {
  category: RadarCategory
  tag: string
  subTag?: string
  matchedText: string
}

export interface LookupSelection {
  paragraphId: string
  startTokenIndex: number
  endTokenIndex: number
  clickedTokenIndex: number
  surfaceText: string
  clickedWord: string
  contextSentence: string
  matchedPhrase?: PhraseEntry
  radarInfo?: RadarInfo
  inspectingSingleWord?: boolean
}

export interface LookupResult {
  term: string
  lemma: string
  surface: string
  isPhrase: boolean
  phraseEntry?: PhraseEntry
  phonetic?: string
  audioUrl?: string
  localEntry?: LocalLexiconEntry
  apiDefinitions: ApiDefinitionItem[]
  simpleSynonyms: string[]
  etymology: EtymologyResult | null
  radarInfo?: RadarInfo
  isLoadingApi: boolean
  apiOffline?: boolean
}

export interface VocabItem {
  id: string
  term: string
  lemma: string
  isPhrase: boolean
  phonetic?: string
  zh: string
  secondaryZh?: string
  simpleSynonyms: string[]
  etymology: EtymologyResult | null
  contextSentence: string
  articleTitle: string
  savedAt: number
  mastered: boolean
  reviewCount: number
}

export type ThemeMode = 'day' | 'night'
export type AccentType = 'en-GB' | 'en-US'

export interface ReaderSettings {
  theme: ThemeMode
  fontSize: number // px, e.g. 15..23
  bilingual: boolean
  radarEnabled: boolean
  rhythmEnabled: boolean
  accent: AccentType
}

export type EssayTrack =
  | 'small-letter'
  | 'small-notice'
  | 'big-picture'
  | 'big-chart'
  | 'big-body'
  | 'big-ending'
  | 'filler'

export type FillerCategory =
  | 'example'
  | 'phenomenon'
  | 'elaboration'
  | 'concession'
  | 'contrast'

export interface EssaySentence {
  id: string
  day: number
  sectionLabel: string
  track: EssayTrack
  fillerCategory?: FillerCategory
  en: string
  zh: string
  clozeTargets: string[]
  exampleTopic: string
  exampleEn: string
  exampleZh: string
  usageTip: string
}

export interface EssayDayPlan {
  day: number
  phase: '小作文骨架' | '大作文双轨' | '充实小句' | '合体清零'
  title: string
  goal: string
  reviewDays: number[]
  isSynthesisDay?: boolean
}

export interface EssayTopicWord {
  en: string
  zh: string
  usage: string
}

export interface EssayTopicPack {
  id: string
  title: string
  subtitle: string
  words: EssayTopicWord[]
}

export interface EssayFullTemplate {
  id: string
  title: string
  badge: string
  scenario: string
  wordCountHint: string
  paragraphs: {
    label: string
    en: string
    zh: string
  }[]
}

export interface EssayProgressState {
  selectedDay: number
  completedDays: number[]
  masteredIds: string[]
  weakIds: string[]
}

