import {
  AlertCircle,
  BookOpenText,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Eye,
  EyeOff,
  Lightbulb,
  Volume2,
} from 'lucide-react'
import { useState, type ReactNode } from 'react'
import { speakText } from '../engine/speechService'
import type { AccentType, EssaySentence } from '../types'

export type StudyMode = 'read' | 'cloze' | 'recall'

interface EssaySentenceCardProps {
  sentence: EssaySentence
  studyMode: StudyMode
  accent: AccentType
  isMastered: boolean
  isWeak: boolean
  defaultShowExample?: boolean
  badgePrefix?: string
  onToggleMastered: (id: string) => void
  onToggleWeak: (id: string) => void
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function renderSlots(text: string, keyPrefix: string): ReactNode[] {
  const parts = text.split(/(\[[^\]]+\])/g)
  return parts.map((part, idx) => {
    if (part.startsWith('[') && part.endsWith(']')) {
      return (
        <span
          key={`${keyPrefix}-slot-${idx}`}
          className="mx-0.5 inline-block rounded px-1.5 py-0.5 font-sans text-[0.82em] font-medium align-baseline"
          style={{
            backgroundColor: 'var(--accent-secondary-soft)',
            color: 'var(--accent-secondary)',
            border: '1px dashed color-mix(in srgb, var(--accent-secondary) 40%, transparent)',
          }}
        >
          {part}
        </span>
      )
    }
    return <span key={`${keyPrefix}-txt-${idx}`}>{part}</span>
  })
}

function cleanForSpeech(text: string): string {
  return text.replace(/\[[^\]]+\]/g, 'something')
}

export function EssaySentenceCard({
  sentence,
  studyMode,
  accent,
  isMastered,
  isWeak,
  defaultShowExample = false,
  badgePrefix,
  onToggleMastered,
  onToggleWeak,
}: EssaySentenceCardProps) {
  const [showExample, setShowExample] = useState(defaultShowExample)
  const [revealedRecall, setRevealedRecall] = useState(false)
  const [revealedBlanks, setRevealedBlanks] = useState<Record<number, boolean>>({})

  const allBlanksRevealed =
    sentence.clozeTargets.length > 0 &&
    sentence.clozeTargets.every((_, i) => Boolean(revealedBlanks[i]))

  const toggleBlank = (idx: number) => {
    setRevealedBlanks((prev) => ({ ...prev, [idx]: !prev[idx] }))
  }

  const toggleAllBlanks = () => {
    if (allBlanksRevealed) {
      setRevealedBlanks({})
    } else {
      const next: Record<number, boolean> = {}
      sentence.clozeTargets.forEach((_, i) => {
        next[i] = true
      })
      setRevealedBlanks(next)
    }
  }

  const renderClozeText = () => {
    const targets = sentence.clozeTargets.filter(Boolean)
    if (targets.length === 0) return renderSlots(sentence.en, sentence.id)

    const sortedTargets = [...targets].sort((a, b) => b.length - a.length)
    const pattern = new RegExp(`(${sortedTargets.map(escapeRegExp).join('|')})`, 'gi')
    const segments = sentence.en.split(pattern)

    let blankCursor = 0
    return segments.map((seg, idx) => {
      const matchedTargetIdx = targets.findIndex(
        (t) => t.toLowerCase() === seg.toLowerCase()
      )
      if (matchedTargetIdx !== -1) {
        const myIdx = blankCursor++
        const isOpen = Boolean(revealedBlanks[myIdx])
        return (
          <button
            key={`${sentence.id}-cloze-${idx}`}
            type="button"
            onClick={() => toggleBlank(myIdx)}
            title={isOpen ? '点击重新遮住' : '点击查看挖空内容'}
            className="mx-0.5 inline-flex items-baseline rounded px-1.5 py-0.5 transition-colors cursor-pointer"
            style={{
              backgroundColor: isOpen
                ? 'var(--accent-primary-soft)'
                : 'var(--bg-elevated)',
              color: isOpen ? 'var(--accent-primary)' : 'var(--text-muted)',
              borderBottom: isOpen
                ? '1.5px solid var(--accent-primary)'
                : '1.5px dashed var(--border-strong)',
            }}
          >
            {isOpen ? seg : '\u00A0'.repeat(Math.min(12, Math.max(5, Math.ceil(seg.length * 0.65))))}
          </button>
        )
      }
      return <span key={`${sentence.id}-seg-${idx}`}>{renderSlots(seg, `${sentence.id}-${idx}`)}</span>
    })
  }

  return (
    <article
      className="rounded-xl border p-4 sm:p-5 transition-colors"
      style={{
        backgroundColor: 'var(--bg-surface)',
        borderColor: isWeak
          ? 'var(--radar-contrast-border)'
          : isMastered
            ? 'var(--radar-causality-border)'
            : 'var(--border-subtle)',
      }}
    >
      {/* Card top row: section tag + audio + status buttons */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-2">
          {badgePrefix && (
            <span
              className="rounded px-1.5 py-0.5 text-[11px] font-medium"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                color: 'var(--text-muted)',
              }}
            >
              {badgePrefix}
            </span>
          )}
          <span
            className="rounded-md px-2 py-0.5 text-xs font-medium"
            style={{
              backgroundColor:
                sentence.track === 'big-chart'
                  ? 'var(--accent-secondary-soft)'
                  : sentence.track === 'filler'
                    ? 'var(--morph-prefix-bg)'
                    : 'var(--accent-primary-soft)',
              color:
                sentence.track === 'big-chart'
                  ? 'var(--accent-secondary)'
                  : sentence.track === 'filler'
                    ? 'var(--morph-prefix-text)'
                    : 'var(--accent-primary)',
            }}
          >
            {sentence.sectionLabel}
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => speakText(cleanForSpeech(sentence.en), accent)}
            title="朗读模板句"
            className="flex h-7 items-center gap-1 rounded-md border px-2 text-xs transition-colors cursor-pointer"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-elevated)',
              color: 'var(--text-secondary)',
            }}
          >
            <Volume2 className="h-3.5 w-3.5" />
            <span className="hidden sm:inline">朗读</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleWeak(sentence.id)}
            className="flex h-7 items-center gap-1 rounded-md border px-2 text-xs font-medium transition-colors cursor-pointer"
            style={{
              borderColor: isWeak ? 'var(--radar-contrast-border)' : 'var(--border-subtle)',
              backgroundColor: isWeak ? 'var(--radar-contrast-bg)' : 'transparent',
              color: isWeak ? 'var(--radar-contrast-text)' : 'var(--text-muted)',
            }}
          >
            <AlertCircle className="h-3.5 w-3.5" />
            <span>{isWeak ? '不熟' : '标不熟'}</span>
          </button>

          <button
            type="button"
            onClick={() => onToggleMastered(sentence.id)}
            className="flex h-7 items-center gap-1 rounded-md border px-2 text-xs font-medium transition-colors cursor-pointer"
            style={{
              borderColor: isMastered ? 'var(--radar-causality-border)' : 'var(--border-subtle)',
              backgroundColor: isMastered ? 'var(--radar-causality-bg)' : 'transparent',
              color: isMastered ? 'var(--radar-causality-text)' : 'var(--text-secondary)',
            }}
          >
            <CheckCircle2 className="h-3.5 w-3.5" />
            <span>{isMastered ? '已背会' : '背会了'}</span>
          </button>
        </div>
      </div>

      {/* Main sentence area according to studyMode */}
      {studyMode === 'recall' ? (
        <div className="space-y-3">
          <p
            className="text-[15px] leading-relaxed font-medium"
            style={{ color: 'var(--text-primary)' }}
          >
            {sentence.zh}
          </p>

          {revealedRecall ? (
            <div
              className="animate-reveal rounded-lg border px-3.5 py-3"
              style={{
                backgroundColor: 'var(--bg-elevated)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <p
                className="font-editorial text-[16px] leading-[1.85]"
                style={{ color: 'var(--text-primary)' }}
              >
                {renderSlots(sentence.en, `${sentence.id}-recall`)}
              </p>
              <button
                type="button"
                onClick={() => setRevealedRecall(false)}
                className="mt-2 inline-flex items-center gap-1 text-xs cursor-pointer"
                style={{ color: 'var(--text-muted)' }}
              >
                <EyeOff className="h-3.5 w-3.5" />
                <span>重新遮住英文</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={() => setRevealedRecall(true)}
              className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-dashed py-3 text-sm font-medium transition-colors cursor-pointer"
              style={{
                borderColor: 'var(--border-strong)',
                backgroundColor: 'var(--bg-page)',
                color: 'var(--accent-primary)',
              }}
            >
              <Eye className="h-4 w-4" />
              <span>心中默背一遍，点击核对英文原句</span>
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-2.5">
          <p
            className="font-editorial text-[16.5px] leading-[1.9]"
            style={{ color: 'var(--text-primary)' }}
          >
            {studyMode === 'cloze'
              ? renderClozeText()
              : renderSlots(sentence.en, `${sentence.id}-read`)}
          </p>

          <div className="flex flex-wrap items-center justify-between gap-2">
            <p
              className="text-sm leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {sentence.zh}
            </p>

            {studyMode === 'cloze' && (
              <button
                type="button"
                onClick={toggleAllBlanks}
                className="shrink-0 inline-flex items-center gap-1 rounded-md px-2 py-1 text-xs font-medium cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--accent-primary)',
                }}
              >
                {allBlanksRevealed ? (
                  <>
                    <EyeOff className="h-3.5 w-3.5" />
                    <span>重新挖空</span>
                  </>
                ) : (
                  <>
                    <Eye className="h-3.5 w-3.5" />
                    <span>显示全部空</span>
                  </>
                )}
              </button>
            )}
          </div>
        </div>
      )}

      {/* Footer: Usage tip + Expandable Real Example */}
      <div
        className="mt-3.5 border-t pt-3 space-y-2.5"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div className="flex flex-wrap items-start justify-between gap-2">
          <p
            className="flex items-start gap-1.5 text-xs leading-relaxed flex-1 min-w-[220px]"
            style={{ color: 'var(--text-muted)' }}
          >
            <Lightbulb
              className="mt-0.5 h-3.5 w-3.5 shrink-0"
              style={{ color: 'var(--accent-secondary)' }}
            />
            <span>{sentence.usageTip}</span>
          </p>

          <button
            type="button"
            onClick={() => setShowExample((s) => !s)}
            className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer shrink-0"
            style={{
              borderColor: showExample ? 'var(--accent-secondary)' : 'var(--border-subtle)',
              backgroundColor: showExample
                ? 'var(--accent-secondary-soft)'
                : 'var(--bg-elevated)',
              color: showExample ? 'var(--accent-secondary)' : 'var(--text-secondary)',
            }}
          >
            <BookOpenText className="h-3.5 w-3.5" />
            <span>{showExample ? '收起套用例句' : '看真实套用例句'}</span>
            {showExample ? (
              <ChevronUp className="h-3.5 w-3.5" />
            ) : (
              <ChevronDown className="h-3.5 w-3.5" />
            )}
          </button>
        </div>

        {showExample && (
          <div
            className="animate-reveal rounded-lg border px-3.5 py-3"
            style={{
              backgroundColor: 'var(--bg-page)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="mb-1.5 flex items-center justify-between gap-2">
              <span
                className="text-xs font-medium"
                style={{ color: 'var(--accent-secondary)' }}
              >
                {sentence.exampleTopic}
              </span>
              <button
                type="button"
                onClick={() => speakText(sentence.exampleEn, accent)}
                title="朗读完整例句"
                className="inline-flex items-center gap-1 rounded px-1.5 py-0.5 text-[11px] cursor-pointer"
                style={{
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--text-secondary)',
                }}
              >
                <Volume2 className="h-3 w-3" />
                <span>读例句</span>
              </button>
            </div>
            <p
              className="font-editorial text-[14.5px] leading-[1.8]"
              style={{ color: 'var(--text-primary)' }}
            >
              {sentence.exampleEn}
            </p>
            <p
              className="mt-1 text-xs leading-relaxed"
              style={{ color: 'var(--text-secondary)' }}
            >
              {sentence.exampleZh}
            </p>
          </div>
        )}
      </div>
    </article>
  )
}
