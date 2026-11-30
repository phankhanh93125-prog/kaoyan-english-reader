import { FileText, X } from 'lucide-react'
import { useMemo, useState } from 'react'
import type { Article, ArticleParagraph } from '../types'

interface ImportArticleModalProps {
  open: boolean
  onClose: () => void
  onImport: (article: Article) => void
}

function splitParagraphBlocks(raw: string): string[] {
  const normalized = raw.replace(/\r\n/g, '\n').trim()
  if (!normalized) return []
  // Prefer double-newline paragraph separation; fall back to single newlines if user pasted single-spaced paragraphs
  const byBlankLine = normalized
    .split(/\n\s*\n+/)
    .map((p) => p.replace(/\n+/g, ' ').trim())
    .filter(Boolean)

  if (byBlankLine.length > 1) return byBlankLine

  return normalized
    .split(/\n+/)
    .map((p) => p.trim())
    .filter(Boolean)
}

export function ImportArticleModal({
  open,
  onClose,
  onImport,
}: ImportArticleModalProps) {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('考研真题')
  const [englishText, setEnglishText] = useState('')
  const [chineseText, setChineseText] = useState('')
  const [error, setError] = useState('')

  const enParas = useMemo(() => splitParagraphBlocks(englishText), [englishText])
  const zhParas = useMemo(() => splitParagraphBlocks(chineseText), [chineseText])

  if (!open) return null

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    if (enParas.length === 0) {
      setError('请至少粘贴一段英文文章正文。')
      return
    }

    const id = `imported-${Date.now()}`
    const derivedTitle =
      title.trim() ||
      enParas[0].split(/[.!?]/)[0].trim().slice(0, 72) ||
      '自定义导入文章'

    const paragraphs: ArticleParagraph[] = enParas.map((en, idx) => ({
      id: `${id}-p${idx + 1}`,
      en,
      zh: zhParas[idx] || undefined,
    }))

    const wordCount = enParas.reduce(
      (sum, p) => sum + p.split(/\s+/).filter(Boolean).length,
      0
    )

    const article: Article = {
      id,
      title: derivedTitle,
      source: 'imported',
      sourceName: '个人导入 · 本地保存',
      category: category.trim() || '自定义导入',
      date: new Date().toISOString().slice(0, 10),
      wordCount,
      readMinutes: Math.max(1, Math.round(wordCount / 180)),
      paragraphs,
    }

    onImport(article)
    setTitle('')
    setEnglishText('')
    setChineseText('')
    setError('')
    onClose()
  }

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4 backdrop-blur-[2px]"
      role="dialog"
      aria-modal="true"
      aria-labelledby="import-modal-title"
      onClick={onClose}
    >
      <div
        className="animate-reveal w-full max-w-2xl overflow-hidden rounded-xl border shadow-2xl"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-strong)',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <div
          className="flex items-center justify-between border-b px-6 py-4"
          style={{ borderColor: 'var(--border-subtle)' }}
        >
          <div className="flex items-center gap-2">
            <FileText className="h-4 w-4" style={{ color: 'var(--accent-primary)' }} />
            <h2
              id="import-modal-title"
              className="font-zh-serif text-base font-semibold"
              style={{ color: 'var(--text-primary)' }}
            >
              导入真题或外刊文章
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭导入窗口"
            className="rounded p-1 cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="max-h-[82vh] space-y-4 overflow-y-auto p-6">
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
            <div className="sm:col-span-2">
              <label
                htmlFor="import-title"
                className="mb-1 block text-xs font-medium"
                style={{ color: 'var(--text-secondary)' }}
              >
                文章标题（选填，留空将自动截取首句）
              </label>
              <input
                id="import-title"
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="例如：2024 考研英语一 Text 2"
                className="w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-1"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>

            <div>
              <label
                htmlFor="import-category"
                className="mb-1 block text-xs font-medium"
                style={{ color: 'var(--text-secondary)' }}
              >
                分类标签
              </label>
              <input
                id="import-category"
                type="text"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                placeholder="考研真题"
                className="w-full rounded-md border px-3 py-2 text-sm outline-none focus:ring-1"
                style={{
                  backgroundColor: 'var(--bg-page)',
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-primary)',
                }}
              />
            </div>
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label
                htmlFor="import-en"
                className="text-xs font-medium"
                style={{ color: 'var(--text-secondary)' }}
              >
                英文正文（必填，段落间用空行分隔）
              </label>
              <span className="text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                已识别 {enParas.length} 段
              </span>
            </div>
            <textarea
              id="import-en"
              rows={7}
              value={englishText}
              onChange={(e) => {
                setEnglishText(e.target.value)
                if (error) setError('')
              }}
              placeholder="在此粘贴任意英文真题或外刊段落..."
              className="font-editorial w-full rounded-md border p-3 text-sm leading-relaxed outline-none focus:ring-1"
              style={{
                backgroundColor: 'var(--bg-page)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          <div>
            <div className="mb-1 flex items-center justify-between">
              <label
                htmlFor="import-zh"
                className="text-xs font-medium"
                style={{ color: 'var(--text-secondary)' }}
              >
                人工参考译文（选填，按段落顺序与英文一一对应）
              </label>
              <span className="text-[11px] tabular-nums" style={{ color: 'var(--text-muted)' }}>
                {zhParas.length > 0 ? `已对齐 ${zhParas.length} 段译文` : '未提供译文'}
              </span>
            </div>
            <textarea
              id="import-zh"
              rows={5}
              value={chineseText}
              onChange={(e) => setChineseText(e.target.value)}
              placeholder="可选：粘贴对应段落的中文参考译文，导入后即可在阅读界面一键切换双语对照模式..."
              className="font-zh-serif w-full rounded-md border p-3 text-sm leading-relaxed outline-none focus:ring-1"
              style={{
                backgroundColor: 'var(--bg-page)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
          </div>

          {error && (
            <p className="text-xs font-medium" style={{ color: 'var(--accent-primary)' }}>
              {error}
            </p>
          )}

          <div
            className="flex items-center justify-end gap-2.5 border-t pt-4"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <button
              type="button"
              onClick={onClose}
              className="rounded-md border px-4 py-2 text-xs font-medium cursor-pointer"
              style={{
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-secondary)',
              }}
            >
              取消
            </button>
            <button
              id="btn-confirm-import"
              type="submit"
              className="rounded-md px-5 py-2 text-xs font-medium transition-opacity cursor-pointer hover:opacity-90"
              style={{
                backgroundColor: 'var(--accent-primary)',
                color: '#faf7f0',
              }}
            >
              保存并开始阅读
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
