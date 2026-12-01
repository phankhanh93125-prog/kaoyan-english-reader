import type { Article, EssayProgressState, ReaderSettings, VocabItem } from '../types'

const KEYS = {
  SETTINGS: 'kaoyan_reader_settings_v1',
  IMPORTED: 'kaoyan_reader_imported_v1',
  SAVED_FEED: 'kaoyan_reader_saved_feed_v1',
  FEED_CACHE: 'kaoyan_reader_feed_cache_v1',
  VOCAB: 'kaoyan_reader_vocab_v1',
  ACTIVE_ARTICLE: 'kaoyan_reader_active_article_v1',
  ESSAY_PROGRESS: 'kaoyan_reader_essay_progress_v1',
} as const

export const DEFAULT_ESSAY_PROGRESS: EssayProgressState = {
  selectedDay: 1,
  completedDays: [],
  masteredIds: [],
  weakIds: [],
}

export const DEFAULT_SETTINGS: ReaderSettings = {
  theme: 'day',
  fontSize: 18,
  bilingual: false,
  radarEnabled: false,
  rhythmEnabled: false,
  accent: 'en-GB',
}

function readJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key)
    if (!raw) return fallback
    return JSON.parse(raw) as T
  } catch {
    return fallback
  }
}

function writeJson<T>(key: string, value: T): void {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function loadSettings(): ReaderSettings {
  return { ...DEFAULT_SETTINGS, ...readJson<Partial<ReaderSettings>>(KEYS.SETTINGS, {}) }
}

export function saveSettings(settings: ReaderSettings): void {
  writeJson(KEYS.SETTINGS, settings)
}

export function loadImportedArticles(): Article[] {
  return readJson<Article[]>(KEYS.IMPORTED, [])
}

export function saveImportedArticles(articles: Article[]): void {
  writeJson(KEYS.IMPORTED, articles)
}

export function loadSavedFeedArticles(): Article[] {
  return readJson<Article[]>(KEYS.SAVED_FEED, [])
}

export function saveSavedFeedArticles(articles: Article[]): void {
  writeJson(KEYS.SAVED_FEED, articles)
}

export function loadCachedFeedArticles(): Article[] {
  return readJson<Article[]>(KEYS.FEED_CACHE, [])
}

export function saveCachedFeedArticles(articles: Article[]): void {
  writeJson(KEYS.FEED_CACHE, articles)
}

export function loadVocabList(): VocabItem[] {
  return readJson<VocabItem[]>(KEYS.VOCAB, [])
}

export function saveVocabList(items: VocabItem[]): void {
  writeJson(KEYS.VOCAB, items)
}

export function loadActiveArticleId(): string | null {
  try {
    return window.localStorage.getItem(KEYS.ACTIVE_ARTICLE)
  } catch {
    return null
  }
}

export function saveActiveArticleId(id: string): void {
  try {
    window.localStorage.setItem(KEYS.ACTIVE_ARTICLE, id)
  } catch {
    // Ignore
  }
}

export function loadEssayProgress(): EssayProgressState {
  const saved = readJson<Partial<EssayProgressState>>(KEYS.ESSAY_PROGRESS, {})
  return {
    selectedDay:
      typeof saved.selectedDay === 'number' && saved.selectedDay >= 1 && saved.selectedDay <= 12
        ? saved.selectedDay
        : 1,
    completedDays: Array.isArray(saved.completedDays) ? saved.completedDays : [],
    masteredIds: Array.isArray(saved.masteredIds) ? saved.masteredIds : [],
    weakIds: Array.isArray(saved.weakIds) ? saved.weakIds : [],
  }
}

export function saveEssayProgress(progress: EssayProgressState): void {
  writeJson(KEYS.ESSAY_PROGRESS, progress)
}

export function exportVocabFile(items: VocabItem[], format: 'json' | 'csv' | 'md'): void {
  let content = ''
  let mime = 'text/plain;charset=utf-8'
  const dateTag = new Date().toISOString().slice(0, 10)
  let filename = `kaoyan-vocab-${dateTag}.${format}`

  if (format === 'json') {
    content = JSON.stringify(items, null, 2)
    mime = 'application/json;charset=utf-8'
  } else if (format === 'csv') {
    const esc = (v: string) => `"${(v || '').replace(/"/g, '""')}"`
    const header = ['词条', '原型', '音标', '中文释义', '英英近义词', '词源拆解', '原句语境', '文章来源', '掌握状态']
    const rows = items.map((item) => [
      esc(item.term),
      esc(item.lemma),
      esc(item.phonetic || ''),
      esc(item.zh + (item.secondaryZh ? `（熟词僻义：${item.secondaryZh}）` : '')),
      esc(item.simpleSynonyms.join(' / ')),
      esc(item.etymology ? item.etymology.evolution : ''),
      esc(item.contextSentence),
      esc(item.articleTitle),
      esc(item.mastered ? '已掌握' : '待复习'),
    ])
    content = '\uFEFF' + [header.join(','), ...rows.map((r) => r.join(','))].join('\n')
    mime = 'text/csv;charset=utf-8'
  } else {
    filename = `kaoyan-vocab-${dateTag}.md`
    content = [
      `# 考研外刊语境生词本 (${dateTag})`,
      '',
      ...items.map((item) => {
        const blocks = item.etymology?.blocks.map((b) => `\`${b.text}\``).join(' + ')
        return [
          `## ${item.term}${item.phonetic ? ` \`${item.phonetic}\`` : ''} ${item.mastered ? '✓ 已掌握' : ''}`,
          `- **释义**：${item.zh}${item.secondaryZh ? ` ｜ **熟词僻义**：${item.secondaryZh}` : ''}`,
          item.simpleSynonyms.length > 0 ? `- **英英近义**：${item.simpleSynonyms.join(' / ')}` : null,
          item.etymology ? `- **词源积木**：${blocks} — ${item.etymology.evolution}` : null,
          `- **原句语境**：> ${item.contextSentence}`,
          `- **来源**：${item.articleTitle}`,
          '',
        ]
          .filter((l) => l !== null)
          .join('\n')
      }),
    ].join('\n')
    mime = 'text/markdown;charset=utf-8'
  }

  const blob = new Blob([content], { type: mime })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = filename
  document.body.appendChild(a)
  a.click()
  document.body.removeChild(a)
  URL.revokeObjectURL(url)
}
