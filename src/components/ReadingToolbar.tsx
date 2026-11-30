import { Languages, Minus, Plus, Radar, Waves } from 'lucide-react'
import { RADAR_CATEGORY_META } from '../data/radarLexicon'
import type { RadarCategory, ReaderSettings } from '../types'

interface ReadingToolbarProps {
  settings: ReaderSettings
  hasTranslation: boolean
  onUpdateSettings: (patch: Partial<ReaderSettings>) => void
}

const RADAR_ORDER: RadarCategory[] = ['contrast', 'boundary', 'attitude', 'causality']

export function ReadingToolbar({
  settings,
  hasTranslation,
  onUpdateSettings,
}: ReadingToolbarProps) {
  return (
    <div
      className="sticky top-14 z-20 border-b px-4 py-2.5 backdrop-blur-md sm:px-8"
      style={{
        backgroundColor: 'color-mix(in srgb, var(--bg-page) 92%, transparent)',
        borderColor: 'var(--border-subtle)',
      }}
    >
      <div className="mx-auto flex max-w-[740px] flex-wrap items-center justify-between gap-2">
        {/* Reading aid switches */}
        <div className="flex flex-wrap items-center gap-1.5 sm:gap-2">
          {/* Bilingual toggle */}
          <button
            id="toggle-bilingual"
            type="button"
            disabled={!hasTranslation}
            onClick={() => onUpdateSettings({ bilingual: !settings.bilingual })}
            title={
              hasTranslation
                ? '在纯英文沉浸与段落双语对照间切换'
                : '当前文章暂无参考译文'
            }
            className="flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer disabled:cursor-not-allowed disabled:opacity-45"
            style={{
              borderColor:
                settings.bilingual && hasTranslation
                  ? 'var(--accent-secondary)'
                  : 'var(--border-subtle)',
              backgroundColor:
                settings.bilingual && hasTranslation
                  ? 'var(--accent-secondary-soft)'
                  : 'var(--bg-surface)',
              color:
                settings.bilingual && hasTranslation
                  ? 'var(--accent-secondary)'
                  : 'var(--text-secondary)',
            }}
          >
            <Languages className="h-3.5 w-3.5" />
            <span>{settings.bilingual && hasTranslation ? '段落双语' : '纯英沉浸'}</span>
          </button>

          {/* Logic & Attitude Radar switch */}
          <button
            id="toggle-radar"
            type="button"
            onClick={() => onUpdateSettings({ radarEnabled: !settings.radarEnabled })}
            title="柔和标出决定句意转折、程度边界、作者态度与因果推论的关键词"
            className="flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer"
            style={{
              borderColor: settings.radarEnabled
                ? 'var(--accent-primary)'
                : 'var(--border-subtle)',
              backgroundColor: settings.radarEnabled
                ? 'var(--accent-primary-soft)'
                : 'var(--bg-surface)',
              color: settings.radarEnabled
                ? 'var(--accent-primary)'
                : 'var(--text-secondary)',
            }}
          >
            <Radar className="h-3.5 w-3.5" />
            <span>逻辑与态度雷达</span>
          </button>

          {/* Sense-Group Rhythm Mode switch */}
          <button
            id="toggle-rhythm"
            type="button"
            onClick={() => onUpdateSettings({ rhythmEnabled: !settings.rhythmEnabled })}
            title="依据标点与自然停顿节奏加入浅灰呼吸分隔符（·），引导视线线性推进"
            className="flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer"
            style={{
              borderColor: settings.rhythmEnabled
                ? 'var(--accent-secondary)'
                : 'var(--border-subtle)',
              backgroundColor: settings.rhythmEnabled
                ? 'var(--accent-secondary-soft)'
                : 'var(--bg-surface)',
              color: settings.rhythmEnabled
                ? 'var(--accent-secondary)'
                : 'var(--text-secondary)',
            }}
          >
            <Waves className="h-3.5 w-3.5" />
            <span>意群节奏 ·</span>
          </button>
        </div>

        {/* Typography size stepper */}
        <div
          className="flex items-center rounded-md border"
          style={{
            borderColor: 'var(--border-subtle)',
            backgroundColor: 'var(--bg-surface)',
          }}
        >
          <button
            id="btn-font-decrease"
            type="button"
            onClick={() =>
              onUpdateSettings({ fontSize: Math.max(15, settings.fontSize - 1) })
            }
            disabled={settings.fontSize <= 15}
            title="缩小字号"
            className="flex h-7 w-7 items-center justify-center transition-colors cursor-pointer disabled:opacity-35"
            style={{ color: 'var(--text-secondary)' }}
          >
            <Minus className="h-3 w-3" />
          </button>
          <span
            className="w-8 text-center text-[11px] font-medium tabular-nums select-none"
            style={{ color: 'var(--text-muted)' }}
          >
            {settings.fontSize}
          </span>
          <button
            id="btn-font-increase"
            type="button"
            onClick={() =>
              onUpdateSettings({ fontSize: Math.min(23, settings.fontSize + 1) })
            }
            disabled={settings.fontSize >= 23}
            title="放大字号"
            className="flex h-7 w-7 items-center justify-center transition-colors cursor-pointer disabled:opacity-35"
            style={{ color: 'var(--text-secondary)' }}
          >
            <Plus className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* Subtle inline legend when Logic & Attitude Radar is active */}
      {settings.radarEnabled && (
        <div className="mx-auto mt-2 flex max-w-[740px] flex-wrap items-center gap-x-4 gap-y-1 text-[11px]">
          {RADAR_ORDER.map((cat) => {
            const meta = RADAR_CATEGORY_META[cat]
            return (
              <span
                key={cat}
                className="inline-flex items-center gap-1.5"
                style={{ color: 'var(--text-secondary)' }}
                title={meta.description}
              >
                <span className={`${meta.cssClass} px-1.5 py-0 text-[10px] font-medium`}>
                  {meta.shortLabel}
                </span>
                <span className="hidden sm:inline" style={{ color: 'var(--text-muted)' }}>
                  {meta.tag}
                </span>
              </span>
            )
          })}
        </div>
      )}
    </div>
  )
}
