import type { Article, ArticleParagraph, FeedTopic } from '../types'

interface Rss2JsonItem {
  title?: string
  pubDate?: string
  link?: string
  guid?: string
  author?: string
  description?: string
  content?: string
}

interface Rss2JsonResponse {
  status?: string
  items?: Rss2JsonItem[]
}

interface FeedSourceConfig {
  topic: Exclude<FeedTopic, 'all'>
  label: string
  rssUrl: string
}

export const FEED_TOPICS: { id: FeedTopic; label: string }[] = [
  { id: 'all', label: '综合' },
  { id: 'technology', label: '科技' },
  { id: 'business', label: '商业' },
  { id: 'environment', label: '环境' },
  { id: 'education', label: '社会' },
]

const FEED_SOURCES: FeedSourceConfig[] = [
  {
    topic: 'technology',
    label: '科技前沿',
    rssUrl: 'https://theconversation.com/us/technology/articles.atom',
  },
  {
    topic: 'business',
    label: '商业经济',
    rssUrl: 'https://theconversation.com/us/business/articles.atom',
  },
  {
    topic: 'environment',
    label: '环境科学',
    rssUrl: 'https://theconversation.com/us/environment/articles.atom',
  },
  {
    topic: 'education',
    label: '社会教育',
    rssUrl: 'https://theconversation.com/us/education/articles.atom',
  },
]

function makeArticleId(rawKey: string): string {
  const slug = rawKey
    .replace(/^https?:\/\//i, '')
    .replace(/[^a-zA-Z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(-56)
  return `feed-${slug || Date.now()}`
}

function cleanText(str: string): string {
  return str
    .replace(/\u00a0/g, ' ')
    .replace(/\s+/g, ' ')
    .trim()
}

/**
 * Parses clean academic essay paragraphs from The Conversation's Atom HTML content.
 * Strips figures, image captions, tracking pixels, "Read more:" promo lines, and author bios.
 */
function extractParagraphsFromHtml(html: string, articleId: string): ArticleParagraph[] {
  if (!html || typeof DOMParser === 'undefined') return []

  const doc = new DOMParser().parseFromString(html, 'text/html')

  // Remove non-body editorial chrome
  doc
    .querySelectorAll('figure, figcaption, img, iframe, script, style, aside, .fine-print')
    .forEach((el) => el.remove())

  const rawBlocks: string[] = []
  const pNodes = doc.querySelectorAll('p, h2, h3')

  pNodes.forEach((node) => {
    const tag = node.tagName.toLowerCase()
    const text = cleanText(node.textContent || '')
    if (!text) return

    // Skip cross-promo / boilerplate lines
    if (
      /^read more\s*:/i.test(text) ||
      /^listen to\b/i.test(text) ||
      /^watch\s*:/i.test(text) ||
      /^this article is republished/i.test(text) ||
      /^the conversation\b/i.test(text) ||
      text.length < 18
    ) {
      return
    }

    // Keep short subheadings only if clearly descriptive, otherwise skip tiny orphan headers
    if (tag === 'h2' || tag === 'h3') {
      return
    }

    rawBlocks.push(text)
  })

  // Merge very short single-sentence paragraphs with the next paragraph for calm periodical cadence
  const merged: string[] = []
  let buffer = ''
  for (const block of rawBlocks) {
    const next = buffer ? `${buffer} ${block}` : block
    const wordCount = next.split(/\s+/).filter(Boolean).length
    if (wordCount < 28) {
      buffer = next
    } else {
      merged.push(next)
      buffer = ''
    }
  }
  if (buffer) {
    if (merged.length > 0 && buffer.split(/\s+/).length < 25) {
      merged[merged.length - 1] += ' ' + buffer
    } else {
      merged.push(buffer)
    }
  }

  return merged.map((en, idx) => ({
    id: `${articleId}-p${idx + 1}`,
    en,
  }))
}

async function fetchSingleFeed(source: FeedSourceConfig): Promise<Article[]> {
  const apiUrl = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(source.rssUrl)}`
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 9000)

  try {
    const res = await fetch(apiUrl, { signal: controller.signal })
    if (!res.ok) throw new Error(`HTTP ${res.status}`)
    const data = (await res.json()) as Rss2JsonResponse
    if (data.status !== 'ok' || !Array.isArray(data.items)) {
      return []
    }

    const articles: Article[] = []
    for (const item of data.items) {
      const title = cleanText(item.title || '')
      if (!title) continue
      if (/\bpodcast\b|\bvideo\b|\bquiz\b/i.test(title)) continue

      const html = item.content || item.description || ''
      const id = makeArticleId(item.guid || item.link || title)
      const paragraphs = extractParagraphsFromHtml(html, id)
      const wordCount = paragraphs.reduce(
        (sum, p) => sum + p.en.split(/\s+/).filter(Boolean).length,
        0
      )

      // Keep substantial analytical essays (>= 260 words, >= 3 paragraphs)
      if (wordCount < 260 || paragraphs.length < 3) continue

      const authorNote = item.author ? `The Conversation · ${item.author.split(',')[0].trim()}` : 'The Conversation'

      articles.push({
        id,
        title,
        subtitle: item.author ? `By ${cleanText(item.author)}` : undefined,
        source: 'feed',
        sourceName: authorNote,
        category: source.label,
        date: item.pubDate ? item.pubDate.slice(0, 10) : new Date().toISOString().slice(0, 10),
        url: item.link,
        wordCount,
        readMinutes: Math.max(2, Math.round(wordCount / 180)),
        paragraphs,
      })
    }

    return articles
  } finally {
    window.clearTimeout(timeout)
  }
}

/**
 * Fetches full-text academic periodical essays from The Conversation (keyless, CORS-enabled).
 * Supports fetching a balanced mix across all 4 Kaoyan domains or a specific domain.
 */
export async function fetchLivePeriodicalArticles(topic: FeedTopic = 'all'): Promise<{
  articles: Article[]
  error?: string
}> {
  const targets =
    topic === 'all'
      ? FEED_SOURCES
      : FEED_SOURCES.filter((s) => s.topic === topic)

  const settled = await Promise.allSettled(targets.map((src) => fetchSingleFeed(src)))

  const buckets: Article[][] = []
  for (const r of settled) {
    if (r.status === 'fulfilled' && r.value.length > 0) {
      buckets.push(r.value)
    }
  }

  if (buckets.length === 0) {
    return {
      articles: [],
      error: '外刊接口当前不可达或超时，已自动为您保留离线精选库与本地已存文章。',
    }
  }

  // Interleave articles round-robin across topics for balanced variety, deduplicating by ID
  const seen = new Set<string>()
  const combined: Article[] = []
  const maxPerBucket = topic === 'all' ? 3 : 10

  for (let round = 0; round < maxPerBucket; round++) {
    for (const bucket of buckets) {
      const candidate = bucket[round]
      if (candidate && !seen.has(candidate.id)) {
        seen.add(candidate.id)
        combined.push(candidate)
      }
    }
  }

  return { articles: combined }
}
