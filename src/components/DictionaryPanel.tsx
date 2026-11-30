import {
  ArrowLeftRight,
  Bookmark,
  BookmarkCheck,
  BookOpenText,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react'
import { RADAR_CATEGORY_META } from '../data/radarLexicon'
import { speakText } from '../engine/speechService'
import type { AccentType, LookupResult, LookupSelection } from '../types'

interface DictionaryPanelProps {
  selection: LookupSelection | null
  result: LookupResult | null
  accent: AccentType
  onToggleAccent: () => void
  onClose: () => void
  onSwitchPhraseOrWord: () => void
  onLookupRelatedWord: (word: string) => void
  isSaved: boolean
  onToggleSave: () => void
}

export function DictionaryPanel({
  selection,
  result,
  accent,
  onToggleAccent,
  onClose,
  onSwitchPhraseOrWord,
  onLookupRelatedWord,
  isSaved,
  onToggleSave,
}: DictionaryPanelProps) {
  const handleSpeak = (text: string) => {
    speakText(text, accent)
  }

  // Idle state on desktop when no word is selected
  if (!selection || !result) {
    return (
      <aside
        aria-label="词源词典卡片"
        className="hidden w-[380px] shrink-0 border-l px-6 py-8 lg:sticky lg:top-14 lg:block lg:h-[calc(100vh-3.5rem)] lg:overflow-y-auto xl:w-[410px]"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="mt-6 space-y-5">
          <div className="flex items-center gap-2" style={{ color: 'var(--accent-primary)' }}>
            <BookOpenText className="h-4 w-4" />
            <span className="text-xs font-semibold tracking-widest uppercase">
              Oxford Etymology Desk
            </span>
          </div>

          <h2
            className="font-zh-serif text-lg font-semibold"
            style={{ color: 'var(--text-primary)' }}
          >
            安静查词 · 词源积木
          </h2>

          <p
            className="text-sm leading-relaxed"
            style={{ color: 'var(--text-secondary)' }}
          >
            点击左侧正文中的任意单词，系统将先扫描前后词窗优先识别考研固定短语，再呈现拉丁/希腊词源拆解、简单英英近义词与标准朗读。
          </p>

          <div
            className="space-y-2.5 rounded-lg border p-4 text-xs"
            style={{
              borderColor: 'var(--border-subtle)',
              backgroundColor: 'var(--bg-page)',
              color: 'var(--text-secondary)',
            }}
          >
            <div className="flex items-center justify-between">
              <span>内置考研固定短语库</span>
              <span className="font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                346 条
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>本地前缀 / 词根 / 后缀表</span>
              <span className="font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                185 · 265 · 74
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span>考研核心与熟词僻义离线词库</span>
              <span className="font-semibold tabular-nums" style={{ color: 'var(--text-primary)' }}>
                5,600+ 词
              </span>
            </div>
          </div>

          <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
            建议先开启「意群节奏 ·」顺着句意线性读完一整段，再点选卡壳的词与短语。
          </p>
        </div>
      </aside>
    )
  }

  const hasBothPhraseAndWord = Boolean(selection.matchedPhrase)
  const showingPhrase = result.isPhrase && Boolean(result.phraseEntry)

  return (
    <>
      {/* Mobile / tablet subtle backdrop */}
      <div
        className="fixed inset-0 z-30 bg-black/25 lg:hidden"
        onClick={onClose}
        aria-hidden="true"
      />

      <aside
        aria-label="词源词典卡片"
        className="fixed right-0 bottom-0 left-0 z-40 max-h-[78vh] overflow-y-auto rounded-t-2xl border-t px-5 py-5 shadow-xl lg:sticky lg:top-14 lg:z-10 lg:h-[calc(100vh-3.5rem)] lg:max-h-none lg:w-[380px] lg:shrink-0 lg:rounded-none lg:border-t-0 lg:border-l lg:px-6 lg:py-6 lg:shadow-none xl:w-[410px]"
        style={{
          backgroundColor: 'var(--bg-surface)',
          borderColor: 'var(--border-subtle)',
        }}
      >
        <div className="animate-reveal space-y-5">
          {/* Top utility row: phrase/word toggle + close */}
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              {showingPhrase ? (
                <span
                  className="rounded px-2 py-0.5 text-[11px] font-medium"
                  style={{
                    backgroundColor: 'var(--accent-secondary-soft)',
                    color: 'var(--accent-secondary)',
                  }}
                >
                  固定短语优先命中
                </span>
              ) : (
                <span
                  className="rounded px-2 py-0.5 text-[11px] font-medium"
                  style={{
                    backgroundColor: 'var(--bg-elevated)',
                    color: 'var(--text-secondary)',
                  }}
                >
                  词源与英英释义
                </span>
              )}

              {hasBothPhraseAndWord && (
                <button
                  id="btn-switch-phrase-word"
                  type="button"
                  onClick={onSwitchPhraseOrWord}
                  className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-medium transition-colors cursor-pointer hover:underline"
                  style={{ color: 'var(--accent-primary)' }}
                >
                  <ArrowLeftRight className="h-3 w-3" />
                  <span>
                    {showingPhrase
                      ? `拆解单词「${selection.clickedWord}」`
                      : `返回短语「${selection.matchedPhrase?.phrase}」`}
                  </span>
                </button>
              )}
            </div>

            <button
              id="btn-close-dict"
              type="button"
              onClick={onClose}
              aria-label="关闭词典卡片"
              className="rounded p-1 transition-colors cursor-pointer"
              style={{ color: 'var(--text-muted)' }}
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          {/* Headword & Audio & Bookmark */}
          <div
            className="border-b pb-4"
            style={{ borderColor: 'var(--border-subtle)' }}
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <h2
                  className="font-editorial text-2xl leading-tight font-bold break-words"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {result.term}
                </h2>

                <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
                  {!showingPhrase &&
                    result.surface.toLowerCase() !== result.lemma.toLowerCase() && (
                      <span
                        className="rounded px-1.5 py-0.5 font-medium"
                        style={{
                          backgroundColor: 'var(--bg-elevated)',
                          color: 'var(--text-secondary)',
                        }}
                      >
                        原形还原：{result.surface} → {result.lemma}
                      </span>
                    )}

                  {result.phonetic && (
                    <span
                      className="font-mono text-xs"
                      style={{ color: 'var(--text-muted)' }}
                    >
                      {result.phonetic}
                    </span>
                  )}
                </div>
              </div>

              {/* Save to contextual vocab notebook */}
              <button
                id="btn-save-vocab"
                type="button"
                onClick={onToggleSave}
                className="flex shrink-0 items-center gap-1 rounded-md border px-2.5 py-1.5 text-xs font-medium transition-colors cursor-pointer"
                style={{
                  borderColor: isSaved
                    ? 'var(--accent-primary)'
                    : 'var(--border-strong)',
                  backgroundColor: isSaved
                    ? 'var(--accent-primary-soft)'
                    : 'var(--bg-page)',
                  color: isSaved ? 'var(--accent-primary)' : 'var(--text-primary)',
                }}
              >
                {isSaved ? (
                  <>
                    <BookmarkCheck className="h-3.5 w-3.5" />
                    <span>已收藏</span>
                  </>
                ) : (
                  <>
                    <Bookmark className="h-3.5 w-3.5" />
                    <span>收藏</span>
                  </>
                )}
              </button>
            </div>

            {/* Pronunciation controls */}
            <div className="mt-3 flex items-center gap-2">
              <button
                id="btn-speak-term"
                type="button"
                onClick={() => handleSpeak(result.term)}
                className="inline-flex items-center gap-1.5 rounded-md border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-elevated)',
                  color: 'var(--text-primary)',
                }}
              >
                <Volume2 className="h-3.5 w-3.5" />
                <span>朗读</span>
              </button>

              <button
                id="btn-toggle-accent"
                type="button"
                onClick={onToggleAccent}
                className="rounded-md border px-2 py-1 text-[11px] font-medium transition-colors cursor-pointer"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'transparent',
                  color: 'var(--text-secondary)',
                }}
                title="切换英音 / 美音朗读"
              >
                {accent === 'en-GB' ? '英音 UK' : '美音 US'}
              </button>

              {result.radarInfo && (
                <span
                  className={`ml-auto rounded px-2 py-0.5 text-[11px] font-medium ${
                    RADAR_CATEGORY_META[result.radarInfo.category].cssClass
                  }`}
                >
                  {result.radarInfo.tag}
                </span>
              )}
            </div>
          </div>

          {/* FIXED PHRASE VIEW */}
          {showingPhrase && result.phraseEntry && (
            <section className="space-y-4">
              <div
                className="rounded-lg border p-4"
                style={{
                  borderColor: 'var(--border-subtle)',
                  backgroundColor: 'var(--bg-page)',
                }}
              >
                <div
                  className="text-[11px] font-semibold tracking-wider uppercase"
                  style={{ color: 'var(--accent-secondary)' }}
                >
                  考研精准释义
                </div>
                <p
                  className="font-zh-serif mt-1.5 text-base font-medium leading-relaxed"
                  style={{ color: 'var(--text-primary)' }}
                >
                  {result.phraseEntry.zh}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-1.5">
                  <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                    英英直觉：
                  </span>
                  <span
                    className="font-editorial text-xs italic"
                    style={{ color: 'var(--text-secondary)' }}
                  >
                    {result.phraseEntry.en}
                  </span>
                </div>

                {result.phraseEntry.note && (
                  <p
                    className="mt-2.5 border-t pt-2 text-xs leading-relaxed"
                    style={{
                      borderColor: 'var(--border-subtle)',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    {result.phraseEntry.note}
                  </p>
                )}
              </div>

              <div
                className="rounded-lg border px-3.5 py-3 text-xs leading-relaxed"
                style={{
                  borderColor: 'var(--border-subtle)',
                  color: 'var(--text-secondary)',
                }}
              >
                <div
                  className="mb-1 text-[11px] font-medium"
                  style={{ color: 'var(--text-muted)' }}
                >
                  所在原句语境
                </div>
                <p className="font-editorial text-[13px] leading-relaxed">
                  “{selection.contextSentence}”
                </p>
              </div>
            </section>
          )}

          {/* SINGLE WORD VIEW */}
          {!showingPhrase && (
            <>
              {/* Simple Everyday English Synonyms (英英直觉) */}
              {result.simpleSynonyms.length > 0 && (
                <section>
                  <div
                    className="mb-2 text-[11px] font-semibold tracking-wider uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    英英直觉 · 常用近义替换
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {result.simpleSynonyms.map((syn) => (
                      <button
                        key={syn}
                        type="button"
                        onClick={() => onLookupRelatedWord(syn)}
                        className="font-editorial rounded-md border px-2.5 py-1 text-xs transition-colors cursor-pointer"
                        style={{
                          borderColor: 'var(--border-subtle)',
                          backgroundColor: 'var(--bg-page)',
                          color: 'var(--text-primary)',
                        }}
                      >
                        {syn}
                      </button>
                    ))}
                  </div>
                </section>
              )}

              {/* Etymology Building-Block Breakdown */}
              {result.etymology && (
                <section
                  className="rounded-lg border p-4"
                  style={{
                    borderColor: 'var(--border-subtle)',
                    backgroundColor: 'var(--bg-page)',
                  }}
                >
                  <div className="mb-3 flex items-center justify-between">
                    <span
                      className="text-[11px] font-semibold tracking-wider uppercase"
                      style={{ color: 'var(--accent-primary)' }}
                    >
                      词源积木拆解
                    </span>
                    <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      构词演变画面
                    </span>
                  </div>

                  {/* Morpheme Blocks */}
                  <div className="flex flex-wrap items-stretch gap-2">
                    {result.etymology.blocks.map((block, idx) => {
                      const styleVars =
                        block.type === 'prefix'
                          ? {
                              bg: 'var(--morph-prefix-bg)',
                              border: 'var(--morph-prefix-border)',
                              text: 'var(--morph-prefix-text)',
                            }
                          : block.type === 'root'
                          ? {
                              bg: 'var(--morph-root-bg)',
                              border: 'var(--morph-root-border)',
                              text: 'var(--morph-root-text)',
                            }
                          : {
                              bg: 'var(--morph-suffix-bg)',
                              border: 'var(--morph-suffix-border)',
                              text: 'var(--morph-suffix-text)',
                            }

                      return (
                        <div
                          key={`${block.text}-${idx}`}
                          className="min-w-[84px] flex-1 rounded-md border px-2.5 py-2"
                          style={{
                            backgroundColor: styleVars.bg,
                            borderColor: styleVars.border,
                          }}
                        >
                          <div
                            className="font-editorial text-sm font-bold"
                            style={{ color: styleVars.text }}
                          >
                            {block.text}
                          </div>
                          <div
                            className="mt-0.5 text-[10px] font-medium"
                            style={{ color: 'var(--text-muted)' }}
                          >
                            {block.label}
                          </div>
                          <div
                            className="mt-1 text-[11px] leading-snug"
                            style={{ color: 'var(--text-secondary)' }}
                          >
                            {block.detail}
                          </div>
                        </div>
                      )
                    })}
                  </div>

                  {/* Semantic Evolution Narrative */}
                  <p
                    className="mt-3 text-xs leading-relaxed"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {result.etymology.evolution}
                  </p>

                  {/* Same-root family words */}
                  {result.etymology.family.length > 0 && (
                    <div
                      className="mt-3 border-t pt-3"
                      style={{ borderColor: 'var(--border-subtle)' }}
                    >
                      <div
                        className="mb-1.5 text-[11px] font-medium"
                        style={{ color: 'var(--text-muted)' }}
                      >
                        同根词族
                      </div>
                      <div className="space-y-1">
                        {result.etymology.family.map((fam) => (
                          <button
                            key={fam.word}
                            type="button"
                            onClick={() => onLookupRelatedWord(fam.word)}
                            className="flex w-full items-baseline justify-between rounded px-2 py-1 text-left text-xs transition-colors cursor-pointer hover:bg-black/5 dark:hover:bg-white/5"
                          >
                            <span>
                              <span
                                className="font-editorial font-semibold"
                                style={{ color: 'var(--text-primary)' }}
                              >
                                {fam.word}
                              </span>
                              <span
                                className="ml-1.5 font-mono text-[11px]"
                                style={{ color: 'var(--text-muted)' }}
                              >
                                {fam.pos}
                              </span>
                            </span>
                            <span
                              className="ml-2 truncate text-[11px]"
                              style={{ color: 'var(--text-secondary)' }}
                            >
                              {fam.zh}
                            </span>
                          </button>
                        ))}
                      </div>
                    </div>
                  )}
                </section>
              )}

              {/* Local Kaoyan Concise Meaning & Secondary Meaning (熟词僻义) */}
              {result.localEntry && (
                <section className="space-y-2">
                  <div
                    className="text-[11px] font-semibold tracking-wider uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    考研简明释义
                  </div>
                  <p
                    className="font-zh-serif text-[15px] leading-relaxed"
                    style={{ color: 'var(--text-primary)' }}
                  >
                    {result.localEntry.zh}
                  </p>

                  {result.localEntry.secondaryZh && (
                    <div
                      className="flex items-start gap-2 rounded-md border px-3 py-2 text-xs"
                      style={{
                        borderColor: 'var(--accent-primary)',
                        backgroundColor: 'var(--accent-primary-soft)',
                        color: 'var(--accent-primary)',
                      }}
                    >
                      <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                      <div>
                        <span className="font-semibold">熟词僻义：</span>
                        <span>{result.localEntry.secondaryZh}</span>
                      </div>
                    </div>
                  )}
                </section>
              )}

              {/* Authoritative English-to-English Definitions (Free Dictionary API) */}
              <section className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <span
                    className="text-[11px] font-semibold tracking-wider uppercase"
                    style={{ color: 'var(--text-muted)' }}
                  >
                    英英原版释义
                  </span>
                  {result.isLoadingApi && (
                    <span className="text-[11px]" style={{ color: 'var(--text-muted)' }}>
                      联网检索中…
                    </span>
                  )}
                </div>

                {result.isLoadingApi && result.apiDefinitions.length === 0 ? (
                  <div className="space-y-2 py-1">
                    <div
                      className="h-3 w-3/4 animate-pulse rounded"
                      style={{ backgroundColor: 'var(--bg-elevated)' }}
                    />
                    <div
                      className="h-3 w-5/6 animate-pulse rounded"
                      style={{ backgroundColor: 'var(--bg-elevated)' }}
                    />
                  </div>
                ) : result.apiDefinitions.length > 0 ? (
                  <div className="space-y-3">
                    {result.apiDefinitions.map((group, idx) => (
                      <div key={`${group.partOfSpeech}-${idx}`} className="space-y-1.5">
                        <span
                          className="font-editorial text-xs font-semibold italic"
                          style={{ color: 'var(--accent-secondary)' }}
                        >
                          {group.partOfSpeech}
                        </span>
                        <ol className="space-y-1.5 pl-4 text-xs leading-relaxed list-decimal">
                          {group.definitions.map((def, dIdx) => (
                            <li key={dIdx} style={{ color: 'var(--text-primary)' }}>
                              <span className="font-editorial text-[12.5px] leading-relaxed">
                                {def.definition}
                              </span>
                              {def.example && (
                                <p
                                  className="font-editorial mt-0.5 text-[11.5px] italic"
                                  style={{ color: 'var(--text-muted)' }}
                                >
                                  “{def.example}”
                                </p>
                              )}
                            </li>
                          ))}
                        </ol>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-xs leading-relaxed" style={{ color: 'var(--text-muted)' }}>
                    {result.apiOffline
                      ? '当前处于离线或接口受限环境，已自动由本地考研词库与词源引擎呈现。'
                      : '在线词典未收录该派生形式，可参考上方词源拆解与本地核心释义。'}
                  </p>
                )}
              </section>
            </>
          )}
        </div>
      </aside>
    </>
  )
}
