import type { Article, ArticleParagraph } from '../types'

const GUARDIAN_ENDPOINT =
  'https://content.guardianapis.com/search?api-key=test&section=science|technology|business|society&show-fields=bodyText,headline,trailText&page-size=10'

interface GuardianResult {
  id: string
  type: string
  sectionId: string
  sectionName: string
  webPublicationDate: string
  webTitle: string
  webUrl: string
  fields?: {
    headline?: string
    trailText?: string
    bodyText?: string
  }
}

interface GuardianApiResponse {
  response?: {
    status?: string
    results?: GuardianResult[]
  }
}

const SECTION_ZH: Record<string, string> = {
  science: '环境与科学',
  technology: '科技前沿',
  business: '商业经济',
  society: '社会观察',
}

function stripHtml(text: string): string {
  return text.replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim()
}

/**
 * Splits Guardian's flat bodyText cleanly into comfortable periodical paragraphs
 * (3-4 sentences each) for smooth reading.
 */
function splitIntoParagraphs(bodyText: string, articleId: string): ArticleParagraph[] {
  const cleaned = bodyText.replace(/\s+/g, ' ').trim()
  if (!cleaned) return []

  // Split by sentence endings followed by a space and uppercase/quote
  const sentences = cleaned.split(/(?<=[.!?]["”']?)\s+(?=[A-Z“"'])/)
  const paragraphs: ArticleParagraph[] = []

  let bucket: string[] = []
  let bucketWords = 0

  for (const s of sentences) {
    const trimmed = s.trim()
    if (!trimmed) continue
    const wCount = trimmed.split(/\s+/).length
    bucket.push(trimmed)
    bucketWords += wCount

    if (bucket.length >= 3 && bucketWords >= 75) {
      paragraphs.push({
        id: `${articleId}-p${paragraphs.length + 1}`,
        en: bucket.join(' '),
      })
      bucket = []
      bucketWords = 0
    }
  }

  if (bucket.length > 0) {
    if (paragraphs.length > 0 && bucketWords < 35) {
      paragraphs[paragraphs.length - 1].en += ' ' + bucket.join(' ')
    } else {
      paragraphs.push({
        id: `${articleId}-p${paragraphs.length + 1}`,
        en: bucket.join(' '),
      })
    }
  }

  return paragraphs
}

export async function fetchGuardianArticles(): Promise<{
  articles: Article[]
  error?: string
}> {
  const controller = new AbortController()
  const timeout = window.setTimeout(() => controller.abort(), 7000)

  try {
    const res = await fetch(GUARDIAN_ENDPOINT, { signal: controller.signal })
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`)
    }
    const data = (await res.json()) as GuardianApiResponse
    const rawItems = data.response?.results || []

    const articles: Article[] = []
    for (const item of rawItems) {
      // Filter out video, audio, gallery, liveblog, interactive pieces
      if (item.type && item.type !== 'article') continue
      const headline = stripHtml(item.fields?.headline || item.webTitle || '')
      if (/–\s*video\b|\bvideo\b|\bpodcast\b|\bin pictures\b|\blive\b/i.test(headline)) {
        continue
      }

      const bodyText = (item.fields?.bodyText || '').trim()
      const wordCount = bodyText.split(/\s+/).filter(Boolean).length
      // Filter out overly short news briefs
      if (wordCount < 240) continue

      const safeId = `guardian-${item.id.replace(/[^a-zA-Z0-9]/g, '-').slice(0, 48)}`
      const paragraphs = splitIntoParagraphs(bodyText, safeId)
      if (paragraphs.length < 2) continue

      articles.push({
        id: safeId,
        title: headline,
        subtitle: item.fields?.trailText ? stripHtml(item.fields.trailText) : undefined,
        source: 'guardian',
        sourceName: `The Guardian · ${item.sectionName || 'World'}`,
        category: SECTION_ZH[item.sectionId] || '卫报外刊',
        date: item.webPublicationDate ? item.webPublicationDate.slice(0, 10) : '',
        url: item.webUrl,
        wordCount,
        readMinutes: Math.max(2, Math.round(wordCount / 180)),
        paragraphs,
      })
    }

    if (articles.length === 0) {
      return {
        articles: [],
        error: '本次未筛出符合长度的外刊正文，已保持本地精选库可用。',
      }
    }

    return { articles }
  } catch {
    return {
      articles: [],
      error: '《卫报》开放接口当前不可达或超时，已自动为您保留离线精选文章库。',
    }
  } finally {
    window.clearTimeout(timeout)
  }
}
