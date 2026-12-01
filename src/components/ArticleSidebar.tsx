import {
  Archive,
  BookMarked,
  Check,
  Globe,
  RefreshCw,
  Trash2,
  X,
} from 'lucide-react'
import { FEED_TOPICS } from '../engine/feedService'
import type { Article, FeedTopic } from '../types'

interface ArticleSidebarProps {
  open: boolean
  onClose: () => void
  curatedArticles: Article[]
  feedArticles: Article[]
  savedFeedArticles: Article[]
  importedArticles: Article[]
  savedFeedIds: Set<string>
  activeArticleId: string
  activeFeedTopic: FeedTopic
  onSelectArticle: (article: Article) => void
  onSelectFeedTopic: (topic: FeedTopic) => void
  onRefreshFeed: (topic?: FeedTopic) => void
  isFetchingFeed: boolean
  feedNotice: string | null
  onDeleteSavedFeed: (id: string) => void
  onDeleteImported: (id: string) => void
  onOpenImport: () => void
}

function ArticleListItem({
  article,
  active,
  badgeText,
  onSelect,
  onDelete,
}: {
  article: Article
  active: boolean
  badgeText?: string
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
            title="从本地删除该文章"
            aria-label="从本地删除该文章"
            className="shrink-0 rounded p-1 opacity-60 transition-opacity hover:opacity-100 sm:opacity-0 sm:group-hover:opacity-100 cursor-pointer"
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
        {hasZh && <span style={{ color: 'var(--accent-secondary)' }}>双语</span>}
        {badgeText && (
          <span
            className="inline-flex items-center gap-0.5 font-medium"
            style={{ color: 'var(--accent-secondary)' }}
          >
            <Check className="h-3 w-3" />
            {badgeText}
          </span>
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
  feedArticles,
  savedFeedArticles,
  importedArticles,
  savedFeedIds,
  activeArticleId,
  activeFeedTopic,
  onSelectArticle,
  onSelectFeedTopic,
  onRefreshFeed,
  isFetchingFeed,
  feedNotice,
  onDeleteSavedFeed,
  onDeleteImported,
  onOpenImport,
}: ArticleSidebarProps) {
  if (!open) return null

  const localSavedCount = savedFeedArticles.length + importedArticles.length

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
        className="fixed top-14 bottom-0 left-0 z-40 w-[300px] shrink-0 overflow-y-auto border-r px-3.5 py-4 lg:sticky lg:z-10 lg:h-[calc(100vh-3.5rem)]"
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

        {/* Section 2: Keyless Live Periodical Feed (The Conversation) */}
        <section className="mb-6">
          <div className="mb-2 flex items-center justify-between px-1">
            <div
              className="flex items-center gap-1.5 text-xs font-semibold tracking-wide"
              style={{ color: 'var(--text-secondary)' }}
              title="来自 The Conversation 开放学术外刊全文源（免密钥）"
            >
              <Globe className="h-3.5 w-3.5" />
              <span>外刊速递</span>
            </div>
            <button
              id="btn-refresh-feed"
              type="button"
              onClick={() => onRefreshFeed()}
              disabled={isFetchingFeed}
              className="flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer disabled:opacity-50"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-secondary)',
              }}
            >
              <RefreshCw className={`h-3 w-3 ${isFetchingFeed ? 'animate-spin' : ''}`} />
              <span>{isFetchingFeed ? '拉取中' : '刷新拉取'}</span>
            </button>
          </div>

          {/* Topic filter pills */}
          <div className="mb-2.5 flex flex-wrap gap-1 px-1">
            {FEED_TOPICS.map((t) => {
              const selected = activeFeedTopic === t.id
              return (
                <button
                  key={t.id}
                  type="button"
                  disabled={isFetchingFeed}
                  onClick={() => onSelectFeedTopic(t.id)}
                  className="rounded px-2 py-0.5 text-[11px] transition-colors cursor-pointer disabled:opacity-50"
                  style={{
                    backgroundColor: selected
                      ? 'var(--accent-primary-soft)'
                      : 'var(--bg-elevated)',
                    color: selected ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    fontWeight: selected ? 600 : 400,
                  }}
                >
                  {t.label}
                </button>
              )
            })}
          </div>

          {feedNotice && (
            <div
              className="mb-2 rounded-md border px-2.5 py-2 text-[11px] leading-relaxed"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-secondary)',
              }}
            >
              {feedNotice}
            </div>
          )}

          {feedArticles.length > 0 ? (
            <div className="space-y-1">
              {feedArticles.map((article) => (
                <ArticleListItem
                  key={article.id}
                  article={article}
                  active={article.id === activeArticleId}
                  badgeText={savedFeedIds.has(article.id) ? '已存本地' : undefined}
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
              点击「刷新拉取」即可获取 The Conversation 科技、商业、环境与社会最新全文外刊；点开阅读后自动永久保存至本地。
            </p>
          )}
        </section>

        {/* Section 3: Permanent Local Saved Library (Auto-saved feed + User imports) */}
        <section>
          <div className="mb-2 flex items-center justify-between px-1">
            <div
              className="flex items-center gap-1.5 text-xs font-semibold tracking-wide"
              style={{ color: 'var(--text-secondary)' }}
            >
              <Archive className="h-3.5 w-3.5" />
              <span>本地已存文章</span>
              {localSavedCount > 0 && (
                <span className="text-[11px] font-normal" style={{ color: 'var(--text-muted)' }}>
                  ({localSavedCount})
                </span>
              )}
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

          {localSavedCount > 0 ? (
            <div className="space-y-1">
              {savedFeedArticles.map((article) => (
                <ArticleListItem
                  key={article.id}
                  article={article}
                  active={article.id === activeArticleId}
                  badgeText="自动保存"
                  onSelect={() => {
                    onSelectArticle(article)
                    if (window.innerWidth < 1024) onClose()
                  }}
                  onDelete={() => onDeleteSavedFeed(article.id)}
                />
              ))}
              {importedArticles.map((article) => (
                <ArticleListItem
                  key={article.id}
                  article={article}
                  active={article.id === activeArticleId}
                  badgeText="手动导入"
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
              点开任意拉取到的新外刊，或手动粘贴导入真题，都会永久保存在此，除非你主动点击删除。
            </p>
          )}
        </section>
      </aside>
    </>
  )
}
