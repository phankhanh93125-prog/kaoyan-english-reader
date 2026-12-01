import {
  AlertCircle,
  BookMarked,
  CalendarCheck2,
  Check,
  CheckCircle2,
  Copy,
  FileText,
  RotateCcw,
  Sparkles,
  Volume2,
} from 'lucide-react'
import { useMemo, useState } from 'react'
import { ESSAY_DAY_PLANS, ESSAY_SENTENCES } from '../data/essay/sentences'
import { ESSAY_FULL_TEMPLATES, ESSAY_TOPIC_PACKS } from '../data/essay/templatesAndPacks'
import { speakText } from '../engine/speechService'
import type { AccentType, EssayProgressState, FillerCategory } from '../types'
import { EssaySentenceCard, type StudyMode } from './EssaySentenceCard'

type EssaySubView = 'sprint' | 'fillers' | 'templates'

interface EssaySprintViewProps {
  progress: EssayProgressState
  accent: AccentType
  onToggleAccent: () => void
  onUpdateProgress: (updater: (prev: EssayProgressState) => EssayProgressState) => void
}

const FILLER_FILTERS: { key: 'all' | FillerCategory; label: string; desc: string }[] = [
  { key: 'all', label: '全部小句 (10)', desc: '覆盖举例、现状、解释、让步与对比五大实用功能' },
  { key: 'example', label: '举例落地', desc: '观点太抽象时随手举个身边小例子，立刻撑起字数' },
  { key: 'phenomenon', label: '现象佐证', desc: '把画面/图表趋势自然过渡到当代现实生活' },
  { key: 'elaboration', label: '解释延展', desc: '换句直白的话重申要点或延伸双重收获' },
  { key: 'concession', label: '让步缓冲', desc: '先退一步再拉回核心立场，段落更有说服力' },
  { key: 'contrast', label: '对比强调', desc: '特别适合一升一降的图表或双图对比题' },
]

function renderTemplateSlots(text: string) {
  const parts = text.split(/(\[[^\]]+\])/g)
  return parts.map((part, idx) => {
    if (part.startsWith('[') && part.endsWith(']')) {
      return (
        <span
          key={idx}
          className="mx-0.5 inline-block rounded px-1.5 py-0.5 font-sans text-[0.82em] font-medium"
          style={{
            backgroundColor: 'var(--accent-secondary-soft)',
            color: 'var(--accent-secondary)',
          }}
        >
          {part}
        </span>
      )
    }
    return <span key={idx}>{part}</span>
  })
}

export function EssaySprintView({
  progress,
  accent,
  onToggleAccent,
  onUpdateProgress,
}: EssaySprintViewProps) {
  const [subView, setSubView] = useState<EssaySubView>('sprint')
  const [studyMode, setStudyMode] = useState<StudyMode>('read')
  const [onlyWeakInSprint, setOnlyWeakInSprint] = useState(false)
  const [fillerFilter, setFillerFilter] = useState<'all' | FillerCategory>('all')
  const [showTemplateZh, setShowTemplateZh] = useState(true)
  const [copiedId, setCopiedId] = useState<string | null>(null)

  const masteredSet = useMemo(() => new Set(progress.masteredIds), [progress.masteredIds])
  const weakSet = useMemo(() => new Set(progress.weakIds), [progress.weakIds])
  const completedDaySet = useMemo(() => new Set(progress.completedDays), [progress.completedDays])

  const totalCount = ESSAY_SENTENCES.length
  const masteredCount = progress.masteredIds.length
  const weakCount = progress.weakIds.length

  const currentPlan =
    ESSAY_DAY_PLANS.find((p) => p.day === progress.selectedDay) || ESSAY_DAY_PLANS[0]

  const todayNewSentences = useMemo(
    () => ESSAY_SENTENCES.filter((s) => s.day === currentPlan.day),
    [currentPlan.day]
  )

  const todayReviewSentences = useMemo(() => {
    if (currentPlan.day === 12) {
      // Day 12: prioritize weak items, then unmastered items across Days 1-10
      const weakFirst = ESSAY_SENTENCES.filter((s) => weakSet.has(s.id))
      const unmastered = ESSAY_SENTENCES.filter(
        (s) => !weakSet.has(s.id) && !masteredSet.has(s.id)
      )
      return [...weakFirst, ...unmastered]
    }

    const fromReviewDays = ESSAY_SENTENCES.filter((s) =>
      currentPlan.reviewDays.includes(s.day)
    )
    const earlierWeak = ESSAY_SENTENCES.filter(
      (s) =>
        s.day < currentPlan.day &&
        weakSet.has(s.id) &&
        !currentPlan.reviewDays.includes(s.day)
    )
    return [...earlierWeak, ...fromReviewDays]
  }, [currentPlan, weakSet, masteredSet])

  const allWeakSentences = useMemo(
    () => ESSAY_SENTENCES.filter((s) => weakSet.has(s.id)),
    [weakSet]
  )

  const fillerSentences = useMemo(() => {
    const allFillers = ESSAY_SENTENCES.filter((s) => s.track === 'filler')
    if (fillerFilter === 'all') return allFillers
    return allFillers.filter((s) => s.fillerCategory === fillerFilter)
  }, [fillerFilter])

  const handleSelectDay = (day: number) => {
    setOnlyWeakInSprint(false)
    onUpdateProgress((prev) => ({ ...prev, selectedDay: day }))
  }

  const handleToggleDayCompleted = (day: number) => {
    onUpdateProgress((prev) => {
      const exists = prev.completedDays.includes(day)
      const nextDays = exists
        ? prev.completedDays.filter((d) => d !== day)
        : [...prev.completedDays, day].sort((a, b) => a - b)
      return { ...prev, completedDays: nextDays }
    })
  }

  const handleToggleMastered = (id: string) => {
    onUpdateProgress((prev) => {
      const isMastered = prev.masteredIds.includes(id)
      return {
        ...prev,
        masteredIds: isMastered
          ? prev.masteredIds.filter((x) => x !== id)
          : [...prev.masteredIds, id],
        weakIds: isMastered ? prev.weakIds : prev.weakIds.filter((x) => x !== id),
      }
    })
  }

  const handleToggleWeak = (id: string) => {
    onUpdateProgress((prev) => {
      const isWeak = prev.weakIds.includes(id)
      return {
        ...prev,
        weakIds: isWeak ? prev.weakIds.filter((x) => x !== id) : [...prev.weakIds, id],
        masteredIds: isWeak ? prev.masteredIds : prev.masteredIds.filter((x) => x !== id),
      }
    })
  }

  const handleResetProgress = () => {
    if (window.confirm('确定清空当前 12 天作文打卡与熟练度标记吗？')) {
      onUpdateProgress(() => ({
        selectedDay: 1,
        completedDays: [],
        masteredIds: [],
        weakIds: [],
      }))
    }
  }

  const handleCopyTemplate = (id: string, text: string) => {
    navigator.clipboard?.writeText(text).then(() => {
      setCopiedId(id)
      setTimeout(() => setCopiedId(null), 1800)
    })
  }

  const isDayDone = completedDaySet.has(currentPlan.day)
  const percentMastered = Math.round((masteredCount / totalCount) * 100)

  return (
    <div className="mx-auto w-full max-w-[1060px] px-4 py-6 sm:px-6 sm:py-8">
      {/* Editorial Header */}
      <header
        className="mb-6 rounded-2xl border p-5 sm:p-6"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1.5">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="rounded px-2 py-0.5 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--accent-primary-soft)',
                  color: 'var(--accent-primary)',
                }}
              >
                考研英语一 · 稳妥保底冲刺
              </span>
              <span
                className="rounded px-2 py-0.5 text-xs font-medium"
                style={{
                  backgroundColor: 'var(--accent-secondary-soft)',
                  color: 'var(--accent-secondary)',
                }}
              >
                12 天核心打卡 + 6 天自由缓冲
              </span>
            </div>
            <h1
              className="font-zh-serif text-xl font-semibold tracking-tight sm:text-2xl"
              style={{ color: 'var(--text-primary)' }}
            >
              英语一作文模板背诵专题
            </h1>
            <p
              className="text-xs sm:text-sm leading-relaxed max-w-2xl"
              style={{ color: 'var(--text-secondary)' }}
            >
              覆盖小作文（书信与通知）、大作文双轨（图画 + 近年新趋势图表/表格），配套 10 句考场充实小句与全量真实套用例句。前 12 天每天轻量背 4–5 句，最后留足 6 天自由练笔与查漏。
            </p>
          </div>

          {/* Progress summary + accent toggle */}
          <div className="flex flex-col items-end gap-2">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={onToggleAccent}
                className="rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--text-secondary)',
                }}
              >
                朗读：{accent === 'en-GB' ? '英音 UK' : '美音 US'}
              </button>
              <button
                type="button"
                onClick={handleResetProgress}
                title="重置作文背诵进度"
                className="flex h-7 w-7 items-center justify-center rounded-md border transition-colors cursor-pointer"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--text-muted)',
                }}
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
            </div>

            <div
              className="flex items-center gap-3 text-xs tabular-nums"
              style={{ color: 'var(--text-secondary)' }}
            >
              <span>
                已背会{' '}
                <strong style={{ color: 'var(--accent-primary)' }}>
                  {masteredCount}/{totalCount}
                </strong>
              </span>
              <span>·</span>
              <span>
                打卡{' '}
                <strong style={{ color: 'var(--text-primary)' }}>
                  {progress.completedDays.length}/12
                </strong>{' '}
                天
              </span>
              {weakCount > 0 && (
                <>
                  <span>·</span>
                  <span style={{ color: 'var(--radar-contrast-text)' }}>
                    不熟 <strong>{weakCount}</strong> 句
                  </span>
                </>
              )}
            </div>
          </div>
        </div>

        {/* Subtle mastery progress bar */}
        <div className="mt-4">
          <div
            className="h-1.5 w-full overflow-hidden rounded-full"
            style={{ backgroundColor: 'var(--bg-elevated)' }}
          >
            <div
              className="h-full rounded-full transition-all duration-300"
              style={{
                width: `${percentMastered}%`,
                backgroundColor: 'var(--accent-primary)',
              }}
            />
          </div>
        </div>
      </header>

      {/* Sub-navigation & Study mode switcher */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div
          className="inline-flex rounded-lg border p-1"
          style={{
            backgroundColor: 'var(--bg-surface)',
            borderColor: 'var(--border-subtle)',
          }}
        >
          <button
            type="button"
            onClick={() => setSubView('sprint')}
            className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
            style={{
              backgroundColor:
                subView === 'sprint' ? 'var(--accent-primary-soft)' : 'transparent',
              color:
                subView === 'sprint' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            }}
          >
            <CalendarCheck2 className="h-4 w-4" />
            <span>12天打卡</span>
          </button>

          <button
            type="button"
            onClick={() => setSubView('fillers')}
            className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
            style={{
              backgroundColor:
                subView === 'fillers' ? 'var(--accent-primary-soft)' : 'transparent',
              color:
                subView === 'fillers' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            }}
          >
            <Sparkles className="h-4 w-4" />
            <span>充实小句库</span>
          </button>

          <button
            type="button"
            onClick={() => setSubView('templates')}
            className="flex items-center gap-1.5 rounded-md px-3 py-1.5 text-xs sm:text-sm font-medium transition-colors cursor-pointer"
            style={{
              backgroundColor:
                subView === 'templates' ? 'var(--accent-primary-soft)' : 'transparent',
              color:
                subView === 'templates' ? 'var(--accent-primary)' : 'var(--text-secondary)',
            }}
          >
            <FileText className="h-4 w-4" />
            <span>模板总览与词包</span>
          </button>
        </div>

        {/* Study mode controls (for sprint & fillers) */}
        {subView !== 'templates' && (
          <div className="flex flex-wrap items-center gap-2">
            <div
              className="inline-flex items-center rounded-lg border p-0.5 text-xs"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              {(
                [
                  { id: 'read', label: '通读' },
                  { id: 'cloze', label: '挖空' },
                  { id: 'recall', label: '看中背英' },
                ] as { id: StudyMode; label: string }[]
              ).map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setStudyMode(m.id)}
                  className="rounded-md px-2.5 py-1 font-medium transition-colors cursor-pointer"
                  style={{
                    backgroundColor:
                      studyMode === m.id ? 'var(--bg-elevated)' : 'transparent',
                    color:
                      studyMode === m.id ? 'var(--accent-primary)' : 'var(--text-secondary)',
                  }}
                >
                  {m.label}
                </button>
              ))}
            </div>

            {subView === 'sprint' && (
              <button
                type="button"
                onClick={() => setOnlyWeakInSprint((v) => !v)}
                className="flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                style={{
                  borderColor: onlyWeakInSprint
                    ? 'var(--radar-contrast-border)'
                    : 'var(--border-subtle)',
                  backgroundColor: onlyWeakInSprint
                    ? 'var(--radar-contrast-bg)'
                    : 'var(--bg-surface)',
                  color: onlyWeakInSprint
                    ? 'var(--radar-contrast-text)'
                    : 'var(--text-secondary)',
                }}
              >
                <AlertCircle className="h-3.5 w-3.5" />
                <span>只看薄弱句 ({weakCount})</span>
              </button>
            )}
          </div>
        )}
      </div>

      {/* ==================== SUB-VIEW 1: 12天打卡 ==================== */}
      {subView === 'sprint' && (
        <div className="space-y-6">
          {/* 12-Day Roadmap Grid + 6-Day Free Buffer Indicator */}
          <section
            className="rounded-xl border p-4"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
              <span
                className="text-xs font-medium tracking-wide"
                style={{ color: 'var(--text-muted)' }}
              >
                12 天核心路线图（点击切换当天任务）
              </span>
              <span
                className="text-xs"
                style={{ color: 'var(--accent-secondary)' }}
              >
                Day 13–18：预留 6 天自由支配复习与真题练笔
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2 sm:grid-cols-6 lg:grid-cols-12">
              {ESSAY_DAY_PLANS.map((plan) => {
                const active = !onlyWeakInSprint && plan.day === currentPlan.day
                const done = completedDaySet.has(plan.day)
                return (
                  <button
                    key={plan.day}
                    type="button"
                    onClick={() => handleSelectDay(plan.day)}
                    className="flex flex-col items-center justify-center rounded-lg border px-2 py-2 text-center transition-colors cursor-pointer"
                    style={{
                      borderColor: active
                        ? 'var(--accent-primary)'
                        : done
                          ? 'var(--radar-causality-border)'
                          : 'var(--border-subtle)',
                      backgroundColor: active
                        ? 'var(--accent-primary-soft)'
                        : done
                          ? 'var(--radar-causality-bg)'
                          : 'var(--bg-page)',
                    }}
                  >
                    <div className="flex items-center gap-1">
                      <span
                        className="text-xs font-semibold tabular-nums"
                        style={{
                          color: active
                            ? 'var(--accent-primary)'
                            : done
                              ? 'var(--radar-causality-text)'
                              : 'var(--text-primary)',
                        }}
                      >
                        D{plan.day}
                      </span>
                      {done && (
                        <Check
                          className="h-3 w-3"
                          style={{ color: 'var(--radar-causality-text)' }}
                        />
                      )}
                    </div>
                    <span
                      className="mt-0.5 text-[10px] truncate max-w-full"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {plan.phase === '小作文骨架'
                        ? '小作文'
                        : plan.day === 4
                          ? '图画首段'
                          : plan.day === 5
                            ? '图表首段'
                            : plan.phase === '大作文双轨'
                              ? '大作文'
                              : plan.phase === '充实小句'
                                ? '充实句'
                                : '合体清零'}
                    </span>
                  </button>
                )
              })}
            </div>
          </section>

          {/* Weak-only mode OR Selected Day content */}
          {onlyWeakInSprint ? (
            <section className="space-y-4">
              <div className="flex items-center justify-between">
                <h2
                  className="font-zh-serif text-lg font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  薄弱句专攻清零（共 {allWeakSentences.length} 句）
                </h2>
                <button
                  type="button"
                  onClick={() => setOnlyWeakInSprint(false)}
                  className="text-xs underline cursor-pointer"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  返回 Day {currentPlan.day}
                </button>
              </div>

              {allWeakSentences.length === 0 ? (
                <div
                  className="rounded-xl border border-dashed p-10 text-center"
                  style={{
                    borderColor: 'var(--border-strong)',
                    backgroundColor: 'var(--bg-surface)',
                  }}
                >
                  <p
                    className="text-sm font-medium"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    目前没有标为“不熟”的句子
                  </p>
                  <p
                    className="mt-1 text-xs"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    背诵过程中遇到卡壳的句子，点击卡片右上角「标不熟」，就会自动汇集到这里集中清理。
                  </p>
                </div>
              ) : (
                <div className="space-y-3.5">
                  {allWeakSentences.map((s) => (
                    <EssaySentenceCard
                      key={`${s.id}-${studyMode}`}
                      sentence={s}
                      studyMode={studyMode}
                      accent={accent}
                      isMastered={masteredSet.has(s.id)}
                      isWeak={weakSet.has(s.id)}
                      badgePrefix={`Day ${s.day}`}
                      onToggleMastered={handleToggleMastered}
                      onToggleWeak={handleToggleWeak}
                    />
                  ))}
                </div>
              )}
            </section>
          ) : (
            <>
              {/* Current Day Header */}
              <div
                className="flex flex-wrap items-center justify-between gap-4 rounded-xl border px-5 py-4"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-subtle)',
                }}
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="text-xs font-semibold tracking-wider uppercase"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      DAY {currentPlan.day} · {currentPlan.phase}
                    </span>
                  </div>
                  <h2
                    className="mt-0.5 font-zh-serif text-lg font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {currentPlan.title}
                  </h2>
                  <p
                    className="mt-1 text-xs sm:text-sm"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {currentPlan.goal}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => handleToggleDayCompleted(currentPlan.day)}
                  className="flex items-center gap-1.5 rounded-lg border px-4 py-2 text-sm font-medium transition-colors cursor-pointer shrink-0"
                  style={{
                    borderColor: isDayDone
                      ? 'var(--radar-causality-border)'
                      : 'var(--accent-primary)',
                    backgroundColor: isDayDone
                      ? 'var(--radar-causality-bg)'
                      : 'var(--accent-primary)',
                    color: isDayDone ? 'var(--radar-causality-text)' : '#faf7f0',
                  }}
                >
                  <CheckCircle2 className="h-4 w-4" />
                  <span>{isDayDone ? `Day ${currentPlan.day} 已打卡` : `完成 Day ${currentPlan.day} 打卡`}</span>
                </button>
              </div>

              {/* Synthesis Day 11 or 12 special guidance */}
              {currentPlan.day === 11 && (
                <div
                  className="rounded-xl border p-5 space-y-3"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3
                      className="font-zh-serif text-base font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      今日合体任务：串联 5 套完整底板 + 过一遍 6 大高频词包
                    </h3>
                    <button
                      type="button"
                      onClick={() => setSubView('templates')}
                      className="rounded-md px-3 py-1.5 text-xs font-medium cursor-pointer"
                      style={{
                        backgroundColor: 'var(--accent-primary)',
                        color: '#faf7f0',
                      }}
                    >
                      打开「模板总览与词包」 →
                    </button>
                  </div>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    前 10 天已经把全部单句拆解背完。今天建议花 20 分钟做两件事：① 切到「模板总览与词包」通读一遍小作文（书信/通知）和英一大作文（图画正面、图画警示、图表趋势）的整篇衔接；② 在纸上挑一道近几年真题，把方括号里的槽位换成 6 大话题词包里的简单词，完整默写一遍。
                  </p>
                </div>
              )}

              {currentPlan.day === 12 && (
                <div
                  className="rounded-xl border p-5 space-y-2.5"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--accent-secondary)',
                  }}
                >
                  <h3
                    className="font-zh-serif text-base font-semibold"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    收官日 + 接下来 6 天自由缓冲期安排建议
                  </h3>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    今天不派发新句，下方已自动把你标为“不熟”或尚未点“已背会”的句子排在最前。把它们全部点亮后，剩下的 6 天完全由你自由支配：可以隔天定时写 1 篇小作文 + 1 篇图画/图表大作文练手，其余时间安心主攻阅读和专业课。
                  </p>
                </div>
              )}

              {/* Today's New Sentences (Days 1-10) */}
              {todayNewSentences.length > 0 && (
                <section className="space-y-3">
                  <div className="flex items-center justify-between">
                    <h3
                      className="text-sm font-semibold tracking-wide"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      今日新背（{todayNewSentences.length} 句）
                    </h3>
                    <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                      提示：先通读 2 遍并听朗读，再切「挖空」或「看中背英」自测
                    </span>
                  </div>

                  <div className="space-y-3.5">
                    {todayNewSentences.map((s) => (
                      <EssaySentenceCard
                        key={`${s.id}-${studyMode}`}
                        sentence={s}
                        studyMode={studyMode}
                        accent={accent}
                        isMastered={masteredSet.has(s.id)}
                        isWeak={weakSet.has(s.id)}
                        onToggleMastered={handleToggleMastered}
                        onToggleWeak={handleToggleWeak}
                      />
                    ))}
                  </div>
                </section>
              )}

              {/* Today's Spaced Review */}
              {todayReviewSentences.length > 0 && (
                <section className="space-y-3 pt-2">
                  <div className="flex items-center justify-between">
                    <h3
                      className="text-sm font-semibold tracking-wide"
                      style={{ color: 'var(--text-secondary)' }}
                    >
                      {currentPlan.day === 12
                        ? `待清零薄弱/未背句（${todayReviewSentences.length} 句）`
                        : `今日滚动复习（自动回带前序重点与不熟句 · ${todayReviewSentences.length} 句）`}
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {todayReviewSentences.map((s) => (
                      <EssaySentenceCard
                        key={`rev-${s.id}-${studyMode}`}
                        sentence={s}
                        studyMode={studyMode}
                        accent={accent}
                        isMastered={masteredSet.has(s.id)}
                        isWeak={weakSet.has(s.id)}
                        badgePrefix={`Day ${s.day}`}
                        onToggleMastered={handleToggleMastered}
                        onToggleWeak={handleToggleWeak}
                      />
                    ))}
                  </div>
                </section>
              )}

              {currentPlan.day === 12 && todayReviewSentences.length === 0 && (
                <div
                  className="rounded-xl border p-8 text-center"
                  style={{
                    backgroundColor: 'var(--radar-causality-bg)',
                    borderColor: 'var(--radar-causality-border)',
                  }}
                >
                  <p
                    className="font-zh-serif text-base font-semibold"
                    style={{ color: 'var(--radar-causality-text)' }}
                  >
                    全部 44 句核心骨架与充实小句已清零！
                  </p>
                  <p
                    className="mt-1.5 text-xs sm:text-sm"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    现在你拥有整整 6 天自由机动时间，可随时回「模板总览与词包」套写近几年图画/图表真题。
                  </p>
                </div>
              )}
            </>
          )}
        </div>
      )}

      {/* ==================== SUB-VIEW 2: 充实小句库 ==================== */}
      {subView === 'fillers' && (
        <div className="space-y-5">
          <div
            className="rounded-xl border p-4 sm:p-5 space-y-3"
            style={{
              backgroundColor: 'var(--bg-surface)',
              borderColor: 'var(--border-subtle)',
            }}
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h2
                className="font-zh-serif text-base font-semibold"
                style={{ color: 'var(--text-primary)' }}
              >
                考场常用「充实内容小句子」精选库
              </h2>
              <span className="text-xs" style={{ color: 'var(--text-muted)' }}>
                默认展开完整例句 · 写完论点缺字数时随手插一句
              </span>
            </div>

            <div className="flex flex-wrap gap-1.5">
              {FILLER_FILTERS.map((f) => {
                const active = fillerFilter === f.key
                return (
                  <button
                    key={f.key}
                    type="button"
                    onClick={() => setFillerFilter(f.key)}
                    className="rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer"
                    style={{
                      borderColor: active ? 'var(--accent-primary)' : 'var(--border-subtle)',
                      backgroundColor: active
                        ? 'var(--accent-primary-soft)'
                        : 'var(--bg-page)',
                      color: active ? 'var(--accent-primary)' : 'var(--text-secondary)',
                    }}
                  >
                    {f.label}
                  </button>
                )
              })}
            </div>

            <p className="text-xs" style={{ color: 'var(--text-muted)' }}>
              {FILLER_FILTERS.find((f) => f.key === fillerFilter)?.desc}
            </p>
          </div>

          <div className="space-y-3.5">
            {fillerSentences.map((s) => (
              <EssaySentenceCard
                key={`filler-${s.id}-${studyMode}`}
                sentence={s}
                studyMode={studyMode}
                accent={accent}
                isMastered={masteredSet.has(s.id)}
                isWeak={weakSet.has(s.id)}
                defaultShowExample={true}
                badgePrefix={`Day ${s.day}`}
                onToggleMastered={handleToggleMastered}
                onToggleWeak={handleToggleWeak}
              />
            ))}
          </div>
        </div>
      )}

      {/* ==================== SUB-VIEW 3: 模板总览与词包 ==================== */}
      {subView === 'templates' && (
        <div className="space-y-8">
          {/* Section A: 5 Full Assembled Templates */}
          <section className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2
                  className="font-zh-serif text-lg font-semibold"
                  style={{ color: 'var(--text-primary)' }}
                >
                  一、5 套考场合体底板（含图画 + 图表双轨）
                </h2>
                <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                  由 12 天打卡的句子直接拼装而成，无需另背新句；蓝色方括号处按题目填入关键词即可。
                </p>
              </div>
              <button
                type="button"
                onClick={() => setShowTemplateZh((v) => !v)}
                className="rounded-md border px-3 py-1.5 text-xs font-medium cursor-pointer"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-surface)',
                  color: 'var(--text-secondary)',
                }}
              >
                {showTemplateZh ? '隐藏中文对照' : '显示中文对照'}
              </button>
            </div>

            <div className="space-y-5">
              {ESSAY_FULL_TEMPLATES.map((tpl) => {
                const fullEn = tpl.paragraphs.map((p) => p.en).join('\n\n')
                return (
                  <article
                    key={tpl.id}
                    className="rounded-xl border p-5 space-y-4"
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      borderColor: 'var(--border-subtle)',
                    }}
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div className="space-y-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span
                            className="rounded px-2 py-0.5 text-[11px] font-medium"
                            style={{
                              backgroundColor:
                                tpl.id === 'tpl-big-chart'
                                  ? 'var(--accent-secondary-soft)'
                                  : 'var(--accent-primary-soft)',
                              color:
                                tpl.id === 'tpl-big-chart'
                                  ? 'var(--accent-secondary)'
                                  : 'var(--accent-primary)',
                            }}
                          >
                            {tpl.badge}
                          </span>
                          <span
                            className="text-xs"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {tpl.wordCountHint}
                          </span>
                        </div>
                        <h3
                          className="font-zh-serif text-base font-semibold"
                          style={{ color: 'var(--text-primary)' }}
                        >
                          {tpl.title}
                        </h3>
                        <p className="text-xs" style={{ color: 'var(--text-secondary)' }}>
                          {tpl.scenario}
                        </p>
                      </div>

                      <div className="flex items-center gap-1.5 shrink-0">
                        <button
                          type="button"
                          onClick={() =>
                            speakText(fullEn.replace(/\[[^\]]+\]/g, 'something'), accent)
                          }
                          className="flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs cursor-pointer"
                          style={{
                            borderColor: 'var(--border-subtle)',
                            backgroundColor: 'var(--bg-elevated)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          <Volume2 className="h-3.5 w-3.5" />
                          <span>通读</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => handleCopyTemplate(tpl.id, fullEn)}
                          className="flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs cursor-pointer"
                          style={{
                            borderColor: 'var(--border-subtle)',
                            backgroundColor: 'var(--bg-elevated)',
                            color:
                              copiedId === tpl.id
                                ? 'var(--radar-causality-text)'
                                : 'var(--text-secondary)',
                          }}
                        >
                          {copiedId === tpl.id ? (
                            <>
                              <Check className="h-3.5 w-3.5" />
                              <span>已复制</span>
                            </>
                          ) : (
                            <>
                              <Copy className="h-3.5 w-3.5" />
                              <span>复制英文</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>

                    <div className="space-y-3">
                      {tpl.paragraphs.map((para, idx) => (
                        <div
                          key={idx}
                          className="rounded-lg border px-4 py-3 space-y-1.5"
                          style={{
                            backgroundColor: 'var(--bg-page)',
                            borderColor: 'var(--border-subtle)',
                          }}
                        >
                          <div
                            className="text-[11px] font-medium"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {para.label}
                          </div>
                          <p
                            className="font-editorial text-[15px] leading-[1.85] whitespace-pre-line"
                            style={{ color: 'var(--text-primary)' }}
                          >
                            {renderTemplateSlots(para.en)}
                          </p>
                          {showTemplateZh && (
                            <p
                              className="text-xs leading-relaxed whitespace-pre-line pt-1"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              {para.zh}
                            </p>
                          )}
                        </div>
                      ))}
                    </div>
                  </article>
                )
              })}
            </div>
          </section>

          {/* Section B: 6 High-Frequency Easy-to-Spell Topic Word Packs */}
          <section className="space-y-4">
            <div>
              <h2
                className="font-zh-serif text-lg font-semibold flex items-center gap-2"
                style={{ color: 'var(--text-primary)' }}
              >
                <BookMarked className="h-5 w-5" style={{ color: 'var(--accent-primary)' }} />
                <span>二、6 大高频话题好拼替换词包</span>
              </h2>
              <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                专门挑选拼写简单、考场不易写错的高频表达，直接往模板的蓝色方括号里填即可。
              </p>
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              {ESSAY_TOPIC_PACKS.map((pack) => (
                <div
                  key={pack.id}
                  className="rounded-xl border p-4 space-y-3"
                  style={{
                    backgroundColor: 'var(--bg-surface)',
                    borderColor: 'var(--border-subtle)',
                  }}
                >
                  <div>
                    <h3
                      className="font-zh-serif text-base font-semibold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {pack.title}
                    </h3>
                    <p className="text-xs mt-0.5" style={{ color: 'var(--text-muted)' }}>
                      {pack.subtitle}
                    </p>
                  </div>

                  <ul className="space-y-2">
                    {pack.words.map((w) => (
                      <li
                        key={w.en}
                        className="flex items-start justify-between gap-2 rounded-lg px-3 py-2"
                        style={{ backgroundColor: 'var(--bg-page)' }}
                      >
                        <div className="min-w-0">
                          <div className="flex flex-wrap items-baseline gap-2">
                            <span
                              className="font-editorial text-sm font-medium"
                              style={{ color: 'var(--accent-primary)' }}
                            >
                              {w.en}
                            </span>
                            <span
                              className="text-xs font-medium"
                              style={{ color: 'var(--text-primary)' }}
                            >
                              {w.zh}
                            </span>
                          </div>
                          <p
                            className="mt-0.5 text-[11px]"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {w.usage}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => speakText(w.en.replace(/\.\.\./g, ''), accent)}
                          title="朗读短语"
                          className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded cursor-pointer"
                          style={{
                            backgroundColor: 'var(--bg-elevated)',
                            color: 'var(--text-secondary)',
                          }}
                        >
                          <Volume2 className="h-3 w-3" />
                        </button>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  )
}
