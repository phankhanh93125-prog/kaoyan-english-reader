import { BookOpen, Layers, Moon, PanelLeft, PenLine, Plus, Sun } from 'lucide-react'
import type { ThemeMode } from '../types'

export type ActiveTab = 'reader' | 'review' | 'essay'

interface TopHeaderProps {
  activeTab: ActiveTab
  onTabChange: (tab: ActiveTab) => void
  theme: ThemeMode
  onToggleTheme: () => void
  onOpenImport: () => void
  onToggleSidebar: () => void
  sidebarOpen: boolean
  unmasteredCount: number
  totalVocabCount: number
  essayCompletedDaysCount: number
}

export function TopHeader({
  activeTab,
  onTabChange,
  theme,
  onToggleTheme,
  onOpenImport,
  onToggleSidebar,
  sidebarOpen,
  unmasteredCount,
  totalVocabCount,
  essayCompletedDaysCount,
}: TopHeaderProps) {
  return (
    <header
      className="sticky top-0 z-30 border-b backdrop-blur-md"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-surface) 92%, transparent)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto flex h-14 max-w-[1480px] items-center justify-between px-4 sm:px-6">
        {/* Left: Sidebar toggle & editorial masthead */}
        <div className="flex items-center gap-3">
          {activeTab === 'reader' && (
            <button
              id="btn-toggle-sidebar"
              type="button"
              onClick={onToggleSidebar}
              title={sidebarOpen ? '收起文库目录' : '展开文库目录'}
              aria-label={sidebarOpen ? '收起文库目录' : '展开文库目录'}
              className="flex h-8 w-8 items-center justify-center rounded-md border transition-colors cursor-pointer"
              style={{
                borderColor: sidebarOpen ? 'var(--border-strong)' : 'transparent',
                backgroundColor: sidebarOpen ? 'var(--bg-elevated)' : 'transparent',
                color: 'var(--text-secondary)',
              }}
            >
              <PanelLeft className="h-4 w-4" />
            </button>
          )}

          <div className="flex items-baseline gap-2.5 select-none">
            <span
              className="font-zh-serif text-lg font-semibold tracking-tight"
              style={{ color: 'var(--text-primary)' }}
            >
              墨页
            </span>
            <span
              className="hidden text-xs tracking-widest uppercase lg:inline"
              style={{ color: 'var(--text-muted)' }}
            >
              考研外刊 · 词源 · 作文
            </span>
          </div>
        </div>

        {/* Center: Primary navigation tabs */}
        <nav aria-label="主导航" className="flex items-center gap-1">
          <button
            id="tab-reader"
            type="button"
            onClick={() => onTabChange('reader')}
            className="relative flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs sm:px-3.5 sm:text-sm font-medium transition-colors cursor-pointer"
            style={{
              color: activeTab === 'reader' ? 'var(--accent-primary)' : 'var(--text-secondary)',
              backgroundColor:
                activeTab === 'reader' ? 'var(--accent-primary-soft)' : 'transparent',
            }}
          >
            <BookOpen className="h-4 w-4" />
            <span>外刊精读</span>
          </button>

          <button
            id="tab-review"
            type="button"
            onClick={() => onTabChange('review')}
            className="relative flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs sm:px-3.5 sm:text-sm font-medium transition-colors cursor-pointer"
            style={{
              color: activeTab === 'review' ? 'var(--accent-primary)' : 'var(--text-secondary)',
              backgroundColor:
                activeTab === 'review' ? 'var(--accent-primary-soft)' : 'transparent',
            }}
          >
            <Layers className="h-4 w-4" />
            <span>语境复习</span>
            {totalVocabCount > 0 && (
              <span
                className="ml-0.5 rounded-full px-1.5 py-0.5 text-[11px] leading-none font-medium tabular-nums"
                style={{
                  backgroundColor:
                    unmasteredCount > 0 ? 'var(--accent-primary)' : 'var(--bg-elevated)',
                  color: unmasteredCount > 0 ? '#faf7f0' : 'var(--text-muted)',
                }}
                title={`待复习 ${unmasteredCount} / 共收藏 ${totalVocabCount}`}
              >
                {unmasteredCount > 0 ? unmasteredCount : totalVocabCount}
              </span>
            )}
          </button>

          <button
            id="tab-essay"
            type="button"
            onClick={() => onTabChange('essay')}
            className="relative flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs sm:px-3.5 sm:text-sm font-medium transition-colors cursor-pointer"
            style={{
              color: activeTab === 'essay' ? 'var(--accent-primary)' : 'var(--text-secondary)',
              backgroundColor:
                activeTab === 'essay' ? 'var(--accent-primary-soft)' : 'transparent',
            }}
          >
            <PenLine className="h-4 w-4" />
            <span>12天作文</span>
            {essayCompletedDaysCount > 0 && (
              <span
                className="hidden sm:inline-block ml-0.5 rounded-full px-1.5 py-0.5 text-[11px] leading-none font-medium tabular-nums"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--accent-secondary)',
                }}
                title={`已完成 ${essayCompletedDaysCount} / 12 天核心打卡`}
              >
                {essayCompletedDaysCount}/12
              </span>
            )}
          </button>
        </nav>

        {/* Right: Import article & Paper day/night switch */}
        <div className="flex items-center gap-2">
          <button
            id="btn-import-article"
            type="button"
            onClick={onOpenImport}
            className="flex items-center gap-1.5 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer sm:px-3 sm:text-sm"
            style={{
              borderColor: 'var(--border-strong)',
              backgroundColor: 'var(--bg-surface)',
              color: 'var(--text-primary)',
            }}
          >
            <Plus className="h-3.5 w-3.5" />
            <span className="hidden xs:inline sm:inline">导入文章</span>
          </button>

          <button
            id="btn-toggle-theme"
            type="button"
            onClick={onToggleTheme}
            title={theme === 'day' ? '切换深灰夜间模式' : '切换米白纸张日间模式'}
            aria-label={theme === 'day' ? '切换深灰夜间模式' : '切换米白纸张日间模式'}
            className="flex h-8 w-8 items-center justify-center rounded-md border transition-colors cursor-pointer"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-secondary)',
            }}
          >
            {theme === 'day' ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </header>
  )
}
