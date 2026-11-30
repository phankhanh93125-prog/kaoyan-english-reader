import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Circle,
  Download,
  Eye,
  RotateCcw,
  Search,
  Sparkles,
  Trash2,
  Volume2,
} from 'lucide-react'
import { useEffect, useMemo, useState } from 'react'
import { speakText } from '../engine/speechService'
import { exportVocabFile } from '../engine/storageService'
import type { AccentType, VocabItem } from '../types'

interface VocabReviewViewProps {
  items: VocabItem[]
  accent: AccentType
  onToggleMastered: (id: string) => void
  onDeleteItem: (id: string) => void
  onGoToReader: () => void
}

function escapeRegExp(str: string): string {
  return str.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
}

function HighlightedSentence({
  sentence,
  term,
}: {
  sentence: string
  term: string
}) {
  if (!sentence) return null
  const cleanTerm = term.trim()
  if (!cleanTerm) return <span>{sentence}</span>

  const regex = new RegExp(`(${escapeRegExp(cleanTerm)})`, 'ig')
  const parts = sentence.split(regex)

  return (
    <>
      {parts.map((part, idx) =>
        part.toLowerCase() === cleanTerm.toLowerCase() ? (
          <mark
            key={idx}
            className="rounded px-1.5 py-0.5 font-semibold"
            style={{
              backgroundColor: 'var(--hl-word-bg)',
              color: 'var(--accent-primary)',
              boxShadow: 'inset 0 -2px 0 var(--accent-primary)',
            }}
          >
            {part}
          </mark>
        ) : (
          <span key={idx}>{part}</span>
        )
      )}
    </>
  )
}

export function VocabReviewView({
  items,
  accent,
  onToggleMastered,
  onDeleteItem,
  onGoToReader,
}: VocabReviewViewProps) {
  const [subMode, setSubMode] = useState<'cards' | 'list'>('cards')
  const [deckFilter, setDeckFilter] = useState<'pending' | 'all' | 'mastered'>('pending')
  const [cardIndex, setCardIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [searchQuery, setSearchQuery] = useState('')

  const pendingCount = useMemo(() => items.filter((i) => !i.mastered).length, [items])
  const masteredCount = items.length - pendingCount

  const activeDeck = useMemo(() => {
    const filtered = items.filter((item) => {
      if (deckFilter === 'pending') return !item.mastered
      if (deckFilter === 'mastered') return item.mastered
      return true
    })
    if (!searchQuery.trim()) return filtered
    const q = searchQuery.toLowerCase().trim()
    return filtered.filter(
      (i) =>
        i.term.toLowerCase().includes(q) ||
        i.zh.toLowerCase().includes(q) ||
        i.contextSentence.toLowerCase().includes(q)
    )
  }, [items, deckFilter, searchQuery])

  const safeIndex = activeDeck.length > 0 ? Math.min(cardIndex, activeDeck.length - 1) : 0
  const currentCard = activeDeck[safeIndex] || null

  // Keyboard shortcuts in flashcard mode
  useEffect(() => {
    if (subMode !== 'cards' || !currentCard) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement
      ) {
        return
      }
      if (e.code === 'Space') {
        e.preventDefault()
        setRevealed((r) => !r)
      } else if (e.key === 'ArrowRight') {
        setRevealed(false)
        setCardIndex((idx) => (idx + 1) % activeDeck.length)
      } else if (e.key === 'ArrowLeft') {
        setRevealed(false)
        setCardIndex((idx) => (idx - 1 + activeDeck.length) % activeDeck.length)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [subMode, currentCard, activeDeck.length])

  if (items.length === 0) {
    return (
      <main className="mx-auto flex max-w-2xl flex-col items-center px-6 py-24 text-center">
        <div
          className="mb-4 flex h-12 w-12 items-center justify-center rounded-full border"
          style={{
            borderColor: 'var(--border-strong)',
            backgroundColor: 'var(--bg-surface)',
            color: 'var(--accent-primary)',
          }}
        >
          <Sparkles className="h-5 w-5" />
        </div>
        <h1
          className="font-zh-serif text-xl font-semibold"
          style={{ color: 'var(--text-primary)' }}
        >
          语境生词本尚为空白
        </h1>
        <p
          className="mt-2.5 max-w-md text-sm leading-relaxed"
          style={{ color: 'var(--text-secondary)' }}
        >
          在「外刊精读」中点击任意单词或短语并点击「收藏」，词条将连同词源积木与当前原句一并归档于此，供语境卡片复习。
        </p>
        <button
          type="button"
          onClick={onGoToReader}
          className="mt-6 rounded-md px-5 py-2 text-sm font-medium cursor-pointer"
          style={{
            backgroundColor: 'var(--accent-primary)',
            color: '#faf7f0',
          }}
        >
          返回外刊精读
        </button>
      </main>
    )
  }

  return (
    <main className="mx-auto max-w-4xl px-5 py-8 sm:px-8">
      {/* Header & stats */}
      <div
        className="mb-6 flex flex-wrap items-end justify-between gap-4 border-b pb-5"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div>
          <h1
            className="font-zh-serif text-2xl font-semibold"
            style={{ color: 'var(--text-primary)' }}
          >
            语境生词本与卡片复习
          </h1>
          <p className="mt-1 text-xs" style={{ color: 'var(--text-muted)' }}>
            共收藏 {items.length} 条 · 待复习 {pendingCount} 条 · 已掌握 {masteredCount} 条
          </p>
        </div>

        {/* Mode & Export Controls */}
        <div className="flex flex-wrap items-center gap-2">
          <div
            className="flex rounded-md border p-0.5 text-xs"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-surface)',
            }}
          >
            <button
              id="btn-review-mode-cards"
              type="button"
              onClick={() => setSubMode('cards')}
              className="rounded px-3 py-1 font-medium transition-colors cursor-pointer"
              style={{
                backgroundColor:
                  subMode === 'cards' ? 'var(--bg-elevated)' : 'transparent',
                color:
                  subMode === 'cards' ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
            >
              卡片复习
            </button>
            <button
              id="btn-review-mode-list"
              type="button"
              onClick={() => setSubMode('list')}
              className="rounded px-3 py-1 font-medium transition-colors cursor-pointer"
              style={{
                backgroundColor:
                  subMode === 'list' ? 'var(--bg-elevated)' : 'transparent',
                color:
                  subMode === 'list' ? 'var(--text-primary)' : 'var(--text-muted)',
              }}
            >
              生词清单
            </button>
          </div>

          <div className="flex items-center gap-1">
            <button
              id="btn-export-csv"
              type="button"
              onClick={() => exportVocabFile(items, 'csv')}
              className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium cursor-pointer"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-secondary)',
              }}
              title="导出为 CSV 表格（可用于 Excel / Anki）"
            >
              <Download className="h-3.5 w-3.5" />
              <span>CSV</span>
            </button>
            <button
              id="btn-export-json"
              type="button"
              onClick={() => exportVocabFile(items, 'json')}
              className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium cursor-pointer"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-secondary)',
              }}
              title="导出为 JSON 备份数据"
            >
              <span>JSON</span>
            </button>
            <button
              id="btn-export-md"
              type="button"
              onClick={() => exportVocabFile(items, 'md')}
              className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium cursor-pointer"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-surface)',
                color: 'var(--text-secondary)',
              }}
              title="导出为 Markdown 笔记"
            >
              <span>MD</span>
            </button>
          </div>
        </div>
      </div>

      {/* Filter bar */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-1.5 text-xs">
          {(
            [
              ['pending', `待复习 (${pendingCount})`],
              ['all', `全部 (${items.length})`],
              ['mastered', `已掌握 (${masteredCount})`],
            ] as const
          ).map(([key, label]) => (
            <button
              key={key}
              type="button"
              onClick={() => {
                setDeckFilter(key)
                setCardIndex(0)
                setRevealed(false)
              }}
              className="rounded-md border px-3 py-1 font-medium transition-colors cursor-pointer"
              style={{
                borderColor:
                  deckFilter === key ? 'var(--accent-primary)' : 'var(--border-subtle)',
                backgroundColor:
                  deckFilter === key ? 'var(--accent-primary-soft)' : 'var(--bg-surface)',
                color:
                  deckFilter === key ? 'var(--accent-primary)' : 'var(--text-secondary)',
              }}
            >
              {label}
            </button>
          ))}
        </div>

        {subMode === 'list' && (
          <div className="relative w-full sm:w-64">
            <Search
              className="pointer-events-none absolute top-1/2 left-2.5 h-3.5 w-3.5 -translate-y-1/2"
              style={{ color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="检索词条、释义或原句..."
              className="w-full rounded-md border py-1.5 pr-3 pl-8 text-xs outline-none"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
                color: 'var(--text-primary)',
              }}
            />
          </div>
        )}
      </div>

      {/* FLASHCARD REVIEW MODE */}
      {subMode === 'cards' && (
        <div>
          {!currentCard ? (
            <div
              className="rounded-xl border px-6 py-16 text-center"
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-surface)',
              }}
            >
              <p
                className="font-zh-serif text-base font-medium"
                style={{ color: 'var(--text-primary)' }}
              >
                {deckFilter === 'pending'
                  ? '当前待复习词条已全部标记掌握'
                  : '该筛选条件下暂无词条'}
              </p>
              {deckFilter === 'pending' && items.length > 0 && (
                <button
                  type="button"
                  onClick={() => setDeckFilter('all')}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-md border px-4 py-1.5 text-xs font-medium cursor-pointer"
                  style={{
                    borderColor: 'var(--border-strong)',
                    color: 'var(--text-primary)',
                  }}
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>回顾全部 {items.length} 条记录</span>
                </button>
              )}
            </div>
          ) : (
            <div className="space-y-5">
              {/* Progress indicator */}
              <div
                className="flex items-center justify-between text-xs"
                style={{ color: 'var(--text-muted)' }}
              >
                <span className="tabular-nums">
                  第 {safeIndex + 1} / {activeDeck.length} 张
                </span>
                <span>快捷键：Space 翻转 · ← / → 切换</span>
              </div>

              {/* Archival Flashcard */}
              <div
                id="review-flashcard"
                onClick={() => setRevealed((r) => !r)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') setRevealed((r) => !r)
                }}
                className="min-h-[340px] rounded-xl border p-6 transition-colors cursor-pointer sm:p-9"
                style={{
                  backgroundColor: 'var(--bg-surface)',
                  borderColor: 'var(--border-strong)',
                }}
              >
                {/* Top card meta */}
                <div className="mb-6 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <span
                      className="rounded px-2 py-0.5 text-[11px] font-medium"
                      style={{
                        backgroundColor: currentCard.isPhrase
                          ? 'var(--accent-secondary-soft)'
                          : 'var(--bg-elevated)',
                        color: currentCard.isPhrase
                          ? 'var(--accent-secondary)'
                          : 'var(--text-secondary)',
                      }}
                    >
                      {currentCard.isPhrase ? '固定短语' : '外刊词汇'}
                    </span>
                    <span
                      className="truncate text-xs max-w-[240px] sm:max-w-[400px]"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {currentCard.articleTitle}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation()
                      speakText(currentCard.term, accent)
                    }}
                    className="inline-flex items-center gap-1 rounded-md border px-2.5 py-1 text-xs cursor-pointer"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-page)',
                      color: 'var(--text-secondary)',
                    }}
                    title="朗读目标词"
                  >
                    <Volume2 className="h-3.5 w-3.5" />
                    <span>朗读</span>
                  </button>
                </div>

                {/* Front: Original Context Sentence */}
                <div className="space-y-4">
                  <div
                    className="text-[11px] font-semibold tracking-wider uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    原句语境 · 结合上下文回忆含义
                  </div>

                  <blockquote
                    className="font-editorial text-lg leading-[1.85] sm:text-[21px]"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    <HighlightedSentence
                      sentence={currentCard.contextSentence}
                      term={currentCard.term}
                    />
                  </blockquote>
                </div>

                {/* Flip Divider / Back Content */}
                {!revealed ? (
                  <div
                    className="mt-10 flex items-center justify-center gap-2 rounded-lg border border-dashed py-4 text-xs"
                    style={{
                      borderColor: 'var(--border-strong)',
                      color: 'var(--text-muted)',
                    }}
                  >
                    <Eye className="h-4 w-4" />
                    <span>点击卡片或按空格键翻转，核对英英近义词、词源拆解与中文释义</span>
                  </div>
                ) : (
                  <div
                    className="animate-reveal mt-8 space-y-5 border-t pt-6"
                    style={{ borderColor: 'var(--border-subtle)' }}
                    onClick={(e) => e.stopPropagation()}
                  >
                    <div className="flex flex-wrap items-baseline gap-3">
                      <span
                        className="font-editorial text-2xl font-bold"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        {currentCard.term}
                      </span>
                      {currentCard.phonetic && (
                        <span
                          className="font-mono text-xs"
                          style={{ color: 'var(--text-muted)' }}
                        >
                          {currentCard.phonetic}
                        </span>
                      )}
                    </div>

                    {/* Simple English Synonyms */}
                    {currentCard.simpleSynonyms.length > 0 && (
                      <div className="flex flex-wrap items-center gap-2 text-xs">
                        <span style={{ color: 'var(--text-muted)' }}>英英直觉：</span>
                        {currentCard.simpleSynonyms.map((syn) => (
                          <span
                            key={syn}
                            className="font-editorial rounded border px-2 py-0.5"
                            style={{
                              borderColor: 'var(--border-subtle)',
                              backgroundColor: 'var(--bg-page)',
                              color: 'var(--text-primary)',
                            }}
                          >
                            {syn}
                          </span>
                        ))}
                      </div>
                    )}

                    {/* Etymology blocks */}
                    {currentCard.etymology && (
                      <div
                        className="rounded-lg border p-3.5 text-xs"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          backgroundColor: 'var(--bg-page)',
                        }}
                      >
                        <div className="mb-2 flex flex-wrap gap-1.5">
                          {currentCard.etymology.blocks.map((b, idx) => (
                            <span
                              key={idx}
                              className="font-editorial rounded border px-2 py-0.5 font-semibold"
                              style={{
                                borderColor: 'var(--border-strong)',
                                backgroundColor: 'var(--bg-surface)',
                                color:
                                  b.type === 'root'
                                    ? 'var(--accent-primary)'
                                    : 'var(--text-primary)',
                              }}
                            >
                              {b.text}
                            </span>
                          ))}
                        </div>
                        <p
                          className="leading-relaxed"
                          style={{ color: 'var(--text-secondary)' }}
                        >
                          {currentCard.etymology.evolution}
                        </p>
                      </div>
                    )}

                    {/* Chinese meaning & 熟词僻义 */}
                    <div className="space-y-1.5">
                      <p
                        className="font-zh-serif text-base font-medium"
                        style={{ color: 'var(--text-primary)' }}
                      >
                        {currentCard.zh}
                      </p>
                      {currentCard.secondaryZh && (
                        <p
                          className="text-xs font-medium"
                          style={{ color: 'var(--accent-primary)' }}
                        >
                          熟词僻义：{currentCard.secondaryZh}
                        </p>
                      )}
                    </div>
                  </div>
                )}
              </div>

              {/* Action Controls */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => {
                      setRevealed(false)
                      setCardIndex((idx) => (idx - 1 + activeDeck.length) % activeDeck.length)
                    }}
                    className="inline-flex items-center gap-1 rounded-md border px-3 py-2 text-xs font-medium cursor-pointer"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <ChevronLeft className="h-4 w-4" />
                    <span>上一张</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setRevealed(false)
                      setCardIndex((idx) => (idx + 1) % activeDeck.length)
                    }}
                    className="inline-flex items-center gap-1 rounded-md border px-3 py-2 text-xs font-medium cursor-pointer"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      backgroundColor: 'var(--bg-surface)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <span>下一张</span>
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    id="btn-mark-mastered"
                    type="button"
                    onClick={() => {
                      onToggleMastered(currentCard.id)
                      setRevealed(false)
                    }}
                    className="inline-flex items-center gap-1.5 rounded-md border px-4 py-2 text-xs font-medium transition-colors cursor-pointer"
                    style={{
                      borderColor: currentCard.mastered
                        ? 'var(--border-strong)'
                        : 'var(--accent-secondary)',
                      backgroundColor: currentCard.mastered
                        ? 'var(--bg-elevated)'
                        : 'var(--accent-secondary)',
                      color: currentCard.mastered ? 'var(--text-primary)' : '#faf7f0',
                    }}
                  >
                    <CheckCircle2 className="h-4 w-4" />
                    <span>{currentCard.mastered ? '取消已掌握' : '标记已掌握'}</span>
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* WORD LIST VIEW */}
      {subMode === 'list' && (
        <div className="space-y-3">
          {activeDeck.map((item) => (
            <div
              key={item.id}
              className="rounded-lg border p-4 transition-colors"
              style={{
                backgroundColor: 'var(--bg-surface)',
                borderColor: 'var(--border-subtle)',
              }}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-baseline gap-2">
                    <span
                      className="font-editorial text-lg font-bold"
                      style={{ color: 'var(--text-primary)' }}
                    >
                      {item.term}
                    </span>
                    {item.phonetic && (
                      <span className="font-mono text-xs" style={{ color: 'var(--text-muted)' }}>
                        {item.phonetic}
                      </span>
                    )}
                    {item.isPhrase && (
                      <span
                        className="rounded px-1.5 py-0.5 text-[10px]"
                        style={{
                          backgroundColor: 'var(--accent-secondary-soft)',
                          color: 'var(--accent-secondary)',
                        }}
                      >
                        固定短语
                      </span>
                    )}
                  </div>
                  <p className="font-zh-serif text-sm" style={{ color: 'var(--text-primary)' }}>
                    {item.zh}
                    {item.secondaryZh && (
                      <span
                        className="ml-2 text-xs font-sans font-medium"
                        style={{ color: 'var(--accent-primary)' }}
                      >
                        [熟词僻义：{item.secondaryZh}]
                      </span>
                    )}
                  </p>
                </div>

                <div className="flex shrink-0 items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => speakText(item.term, accent)}
                    title="朗读"
                    className="rounded p-1.5 cursor-pointer"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    <Volume2 className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleMastered(item.id)}
                    title={item.mastered ? '已掌握（点击恢复待复习）' : '标记为已掌握'}
                    className="rounded p-1.5 cursor-pointer"
                    style={{
                      color: item.mastered ? 'var(--accent-secondary)' : 'var(--text-muted)',
                    }}
                  >
                    {item.mastered ? (
                      <CheckCircle2 className="h-4 w-4" />
                    ) : (
                      <Circle className="h-4 w-4" />
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => onDeleteItem(item.id)}
                    title="移除该词条"
                    className="rounded p-1.5 cursor-pointer"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {item.simpleSynonyms.length > 0 && (
                <div
                  className="mt-2 flex flex-wrap items-center gap-1.5 text-xs"
                  style={{ color: 'var(--text-secondary)' }}
                >
                  <span style={{ color: 'var(--text-muted)' }}>近义：</span>
                  <span className="font-editorial">{item.simpleSynonyms.join(' · ')}</span>
                </div>
              )}

              {item.etymology && (
                <p
                  className="mt-2 rounded px-2.5 py-1.5 text-xs leading-relaxed"
                  style={{
                    backgroundColor: 'var(--bg-page)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  {item.etymology.evolution}
                </p>
              )}

              <p
                className="font-editorial mt-2.5 border-l-2 pl-3 text-xs leading-relaxed italic"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-secondary)',
                }}
              >
                <HighlightedSentence sentence={item.contextSentence} term={item.term} />
              </p>
            </div>
          ))}
        </div>
      )}
    </main>
  )
}
