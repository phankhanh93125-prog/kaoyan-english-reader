import { BookMarked, Globe, RefreshCw, Trash2, Upload, X } from 'lucide-react'
import type { Article } from '../types'

interface ArticleSidebarProps {
  open: boolean
  onClose: () => void
  curatedArticles: Article[]
  guardianArticles: Article[]
  importedArticles: Article[]
  activeArticleId: string
  onSelectArticle: (article: Article) => void
  onRefreshGuardian: () => void
  isFetchingGuardian: boolean
  guardianNotice: string | null
  onDeleteImported: (id: string) => void
  onOpenImport: () => void
}

function ArticleListItem({
  article,
  active,
  onSelect,
  onDelete,
}: {
  article: Article
  active: boolean
  onSelect: () => void
  onDelete?: () => void
}) {
  const hasZh = article.paragraphs.some((p) => Boolean(p.zh?.trim()))

  return (
    <div
      className="group relative rounded-md border px-3 py-2.5 transition-colors cursor-pointer"
      style={{
        borderColor: active ? 'var(--accent-primary)' : 'transparent',
        backgroundColor: active ? 'var(--bg-elevated)' : 'transparent',
      }}
      onClick={onSelect}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onSelect()
        }
      }}
    >
      <div className="flex items-start justify-between gap-2">
        <h3
          className="font-editorial text-[13px] leading-snug font-semibold line-clamp-2"
          style={{ color: active ? 'var(--accent-primary)' : 'var(--text-primary)' }}
        >
          {article.title}
        </h3>
        {onDelete && (
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation()
              onDelete()
            }}
            title="删除该导入文章"
            className="shrink-0 rounded p-1 opacity-0 transition-opacity group-hover:opacity-100 cursor-pointer"
            style={{ color: 'var(--text-muted)' }}
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        )}
      </div>

      <div
        className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[11px]"
        style={{ color: 'var(--text-muted)' }}
      >
        <span
          className="rounded px-1.5 py-0.5"
          style={{
            backgroundColor: active ? 'var(--bg-surface)' : 'var(--bg-elevated)',
            color: 'var(--text-secondary)',
          }}
        >
          {article.category}
        </span>
        {hasZh && (
          <span style={{ color: 'var(--accent-secondary)' }}>双语</span>
        )}
        <span>{article.wordCount} 词</span>
        <span>· {article.readMinutes} 分钟</span>
      </div>
    </div>
  )
}

export function ArticleSidebar({
  open,
  onClose,
  curatedArticles,
  guardianArticles,
  importedArticles,
  activeArticleId,
  onSelectArticle,
  onRefreshGuardian,
  isFetchingGuardian,
  guardianNotice,
  onDeleteImported,
  onOpenImport,
}: ArticleSidebarProps) {
  if (!open) return null

  return (
    <>
      {/* Mobile backdrop */}
      <div
        className="fixed inset-0 z-30 bg-black/30 lg:hidden"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        aria-label="外刊文章目录"
        className="fixed top-14 bottom-0 left-0 z-40 w-[290px] shrink-0 overflow-y-auto border-r px-3.5 py-4 lg:sticky lg:z-10 lg:h-[calc(100vh-3.5rem)]"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="mb-3 flex items-center justify-between lg:hidden">
          <span
            className="text-xs font-semibold tracking-wider uppercase"
            style={{ color: 'var(--text-muted)' }}
          >
            外刊书目
          </span>
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1 cursor-pointer"
            style={{ color: 'var(--text-secondary)' }}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Section 1: Curated Offline Library */}
        <section className="mb-6">
          <div className="mb-2 flex items-center justify-between px-1">
            <div
              className="flex items-center gap-1.5 text-xs font-semibold tracking-wide"
              style={{ color: 'var(--text-secondary)' }}
            >
              <BookMarked className="h-3.5 w-3.5" />
              <span>离线精选库</span>
            </div>
            <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
              {curatedArticles.length} 篇
            </span>
          </div>
          <div className="space-y-1">
            {curatedArticles.map((article) => (
              <ArticleListItem
                key={article.id}
                article={article}
                active={article.id === activeArticleId}
                onSelect={() => {
                  onSelectArticle(article)
                  if (window.innerWidth < 1024) onClose()
                }}
              />
            ))}
          </div>
        </section>

        {/* Section 2: The Guardian Live Feed */}
        <section className="mb-6">
          <div className="mb-2 flex items-center justify-between px-1">
            <div
              className="flex items-center gap-1.5 text-xs font-semibold tracking-wide"
              style={{ color: 'var(--text-secondary)' }}
            >
              <Globe className="h-3.5 w-3.5" />
              <span>《卫报》速递</span>
            </div>
            <button
              id="btn-refresh-guardian"
              type="button"
              onClick={onRefreshGuardian}
              disabled={isFetchingGuardian}
              className="flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer disabled:opacity-50"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-secondary)',
              }}
            >
              <RefreshCw className={`h-3 w-3 ${isFetchingGuardian ? 'animate-spin' : ''}`} />
              <span>{isFetchingGuardian ? '拉取中' : '刷新拉取'}</span>
            </button>
          </div>

          {guardianNotice && (
            <div
              className="mb-2 rounded-md border px-2.5 py-2 text-[11px] leading-relaxed"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-secondary)',
              }}
            >
              {guardianNotice}
            </div>
          )}

          {guardianArticles.length > 0 ? (
            <div className="space-y-1">
              {guardianArticles.map((article) => (
                <ArticleListItem
                  key={article.id}
                  article={article}
                  active={article.id === activeArticleId}
                  onSelect={() => {
                    onSelectArticle(article)
                    if (window.innerWidth < 1024) onClose()
                  }}
                />
              ))}
            </div>
          ) : (
            <p
              className="px-2 py-2 text-xs leading-relaxed"
              style={{ color: 'var(--text-muted)' }}
            >
              点击「刷新拉取」获取《卫报》科技、商业、科学与社会板块最新长文；离线时自动保持本地精选库可读。
            </p>
          )}
        </section>

        {/* Section 3: User Imported Articles */}
        <section>
          <div className="mb-2 flex items-center justify-between px-1">
            <div
              className="flex items-center gap-1.5 text-xs font-semibold tracking-wide"
              style={{ color: 'var(--text-secondary)' }}
            >
              <Upload className="h-3.5 w-3.5" />
              <span>我的导入</span>
            </div>
            <button
              type="button"
              onClick={onOpenImport}
              className="text-[11px] underline-offset-2 hover:underline cursor-pointer"
              style={{ color: 'var(--accent-primary)' }}
            >
              + 粘贴真题
            </button>
          </div>

          {importedArticles.length > 0 ? (
            <div className="space-y-1">
              {importedArticles.map((article) => (
                <ArticleListItem
                  key={article.id}
                  article={article}
                  active={article.id === activeArticleId}
                  onSelect={() => {
                    onSelectArticle(article)
                    if (window.innerWidth < 1024) onClose()
                  }}
                  onDelete={() => onDeleteImported(article.id)}
                />
              ))}
            </div>
          ) : (
            <p
              className="px-2 py-1.5 text-xs leading-relaxed"
              style={{ color: 'var(--text-muted)' }}
            >
              支持粘贴任意考研真题或英文长文及参考译文，保存在本地浏览器中。
            </p>
          )}
        </section>
      </aside>
    </>
  )
}
