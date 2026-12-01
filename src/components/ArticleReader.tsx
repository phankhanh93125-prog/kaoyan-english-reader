import { ExternalLink } from 'lucide-react'
import { Fragment, useMemo, useState } from 'react'
import { RADAR_CATEGORY_META } from '../data/radarLexicon'
import { buildWordTokenRefs, matchFixedPhraseAt } from '../engine/phraseMatcher'
import {
  extractSentenceAt,
  tokenizeParagraph,
  type ParagraphToken,
} from '../engine/textProcessor'
import type { Article, LookupSelection, RadarInfo, ReaderSettings } from '../types'

interface ArticleReaderProps {
  article: Article
  settings: ReaderSettings
  selection: LookupSelection | null
  onSelectToken: (selection: LookupSelection) => void
}

interface TokenizedParagraphData {
  id: string
  zh?: string
  tokens: ParagraphToken[]
  wordRefs: ReturnType<typeof buildWordTokenRefs>
  tokenTexts: string[]
}

export function ArticleReader({
  article,
  settings,
  selection,
  onSelectToken,
}: ArticleReaderProps) {
  const [hoveredRadar, setHoveredRadar] = useState<{
    paragraphId: string
    tokenIndex: number
    info: RadarInfo
  } | null>(null)

  const parsedParagraphs: TokenizedParagraphData[] = useMemo(() => {
    return article.paragraphs.map((p) => {
      const tokens = tokenizeParagraph(p.en)
      const wordRefs = buildWordTokenRefs(tokens)
      const tokenTexts = tokens.map((t) => t.text)
      return {
        id: p.id,
        zh: p.zh,
        tokens,
        wordRefs,
        tokenTexts,
      }
    })
  }, [article])

  const handleWordClick = (para: TokenizedParagraphData, tokenIndex: number) => {
    const clickedToken = para.tokens[tokenIndex]
    if (!clickedToken || !clickedToken.isWord) return

    const wordPos = para.wordRefs.findIndex((r) => r.tokenIndex === tokenIndex)
    const contextSentence = extractSentenceAt(para.tokens, tokenIndex)
    const phraseHit =
      wordPos >= 0
        ? matchFixedPhraseAt(para.wordRefs, wordPos, para.tokenTexts)
        : null

    if (phraseHit) {
      onSelectToken({
        paragraphId: para.id,
        startTokenIndex: phraseHit.startTokenIndex,
        endTokenIndex: phraseHit.endTokenIndex,
        clickedTokenIndex: tokenIndex,
        surfaceText: phraseHit.surfaceText,
        clickedWord: clickedToken.text,
        contextSentence,
        matchedPhrase: phraseHit.entry,
        radarInfo: clickedToken.radar,
        inspectingSingleWord: false,
      })
    } else {
      onSelectToken({
        paragraphId: para.id,
        startTokenIndex: tokenIndex,
        endTokenIndex: tokenIndex,
        clickedTokenIndex: tokenIndex,
        surfaceText: clickedToken.text,
        clickedWord: clickedToken.text,
        contextSentence,
        radarInfo: clickedToken.radar,
        inspectingSingleWord: true,
      })
    }
  }

  return (
    <article className="mx-auto w-full max-w-[740px] px-5 pt-8 pb-24 sm:px-8 sm:pt-10">
      {/* Editorial Header */}
      <header
        className="mb-8 border-b pb-6"
        style={{ borderColor: 'var(--border-subtle)' }}
      >
        <div
          className="mb-3 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs tracking-wide"
          style={{ color: 'var(--text-muted)' }}
        >
          <span
            className="font-semibold tracking-wider"
            style={{ color: 'var(--accent-primary)' }}
          >
            {article.category}
          </span>
          <span>·</span>
          <span>{article.sourceName}</span>
          {article.date && (
            <>
              <span>·</span>
              <time dateTime={article.date}>{article.date}</time>
            </>
          )}
          <span>·</span>
          <span>
            {article.wordCount} 词 / 约 {article.readMinutes} 分钟
          </span>
          {article.source === 'feed' && (
            <>
              <span>·</span>
              <span style={{ color: 'var(--accent-secondary)' }}>已自动保存至本地</span>
            </>
          )}
          {article.url && (
            <a
              href={article.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 underline-offset-2 hover:underline"
              style={{ color: 'var(--accent-secondary)' }}
            >
              <span>原文链接</span>
              <ExternalLink className="h-3 w-3" />
            </a>
          )}
        </div>

        <h1
          className="font-editorial text-2xl leading-[1.32] font-bold tracking-tight sm:text-[30px]"
          style={{ color: 'var(--text-primary)' }}
        >
          {article.title}
        </h1>

        {article.subtitle && (
          <p
            className="font-editorial mt-3 text-[15px] leading-relaxed italic sm:text-[16px]"
            style={{ color: 'var(--text-secondary)' }}
          >
            {article.subtitle}
          </p>
        )}
      </header>

      {/* Body Paragraphs */}
      <div className="space-y-7">
        {parsedParagraphs.map((para) => (
          <div key={para.id} className="space-y-3">
            <p
              className="font-editorial select-text"
              style={{
                fontSize: `${settings.fontSize}px`,
                lineHeight: 1.85,
                color: 'var(--text-primary)',
              }}
            >
              {para.tokens.map((tok) => {
                const isSelectedSpan =
                  selection &&
                  selection.paragraphId === para.id &&
                  tok.index >= selection.startTokenIndex &&
                  tok.index <= selection.endTokenIndex

                const isPhraseHighlight =
                  Boolean(isSelectedSpan) &&
                  Boolean(selection?.matchedPhrase) &&
                  !selection?.inspectingSingleWord

                const isSingleHighlight =
                  Boolean(isSelectedSpan) &&
                  (!selection?.matchedPhrase ||
                    (selection.inspectingSingleWord &&
                      tok.index === selection.clickedTokenIndex))

                const showRadar = settings.radarEnabled && Boolean(tok.radar)
                const radarMeta = tok.radar
                  ? RADAR_CATEGORY_META[tok.radar.category]
                  : null

                const isRadarHovered =
                  showRadar &&
                  hoveredRadar?.paragraphId === para.id &&
                  hoveredRadar?.tokenIndex === tok.index

                return (
                  <Fragment key={tok.index}>
                    {settings.rhythmEnabled && tok.rhythmBefore && (
                      <span className="rhythm-divider" aria-hidden="true">
                        ·
                      </span>
                    )}

                    {tok.isWord ? (
                      <span
                        className={[
                          'reader-token relative inline',
                          showRadar && radarMeta ? radarMeta.cssClass : '',
                          isPhraseHighlight ? 'reader-token-selected-phrase' : '',
                          isSingleHighlight ? 'reader-token-selected-word' : '',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                        onClick={() => handleWordClick(para, tok.index)}
                        onMouseEnter={() => {
                          if (showRadar && tok.radar) {
                            setHoveredRadar({
                              paragraphId: para.id,
                              tokenIndex: tok.index,
                              info: tok.radar,
                            })
                          }
                        }}
                        onMouseLeave={() => {
                          if (
                            hoveredRadar?.paragraphId === para.id &&
                            hoveredRadar?.tokenIndex === tok.index
                          ) {
                            setHoveredRadar(null)
                          }
                        }}
                      >
                        {tok.text}

                        {isRadarHovered && tok.radar && (
                          <span
                            role="tooltip"
                            className="pointer-events-none absolute bottom-full left-1/2 z-30 mb-1.5 -translate-x-1/2 rounded border px-2 py-0.5 text-[11px] font-sans font-medium whitespace-nowrap shadow-sm"
                            style={{
                              backgroundColor: 'var(--bg-surface)',
                              borderColor: 'var(--border-strong)',
                              color: `var(--radar-${tok.radar.category}-text)`,
                            }}
                          >
                            {tok.radar.tag}
                            {tok.radar.subTag ? ` · ${tok.radar.subTag}` : ''}
                          </span>
                        )}
                      </span>
                    ) : (
                      <span
                        className={
                          isPhraseHighlight
                            ? 'reader-token-selected-phrase'
                            : undefined
                        }
                      >
                        {tok.text}
                      </span>
                    )}

                    {settings.rhythmEnabled && tok.rhythmAfter && (
                      <span className="rhythm-divider" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </Fragment>
                )
              })}
            </p>

            {/* Paragraph-aligned Chinese Reference Translation */}
            {settings.bilingual && para.zh && (
              <p
                className="font-zh-serif border-l-2 pl-4 text-[15px] leading-[1.8]"
                style={{
                  borderColor: 'var(--border-strong)',
                  color: 'var(--text-secondary)',
                }}
              >
                {para.zh}
              </p>
            )}
          </div>
        ))}
      </div>

      {/* Subtle archival colophon footer */}
      <footer
        className="mt-12 border-t pt-5 text-xs"
        style={{
          borderColor: 'var(--border-subtle)',
          color: 'var(--text-muted)',
        }}
      >
        点选文中任意单词，自动优先识别固定短语并呈现词源积木与英英直觉；收藏词条将连同当前原句一并归档。
      </footer>
    </article>
  )
}
