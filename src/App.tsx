import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArticleReader } from './components/ArticleReader'
import { ArticleSidebar } from './components/ArticleSidebar'
import { DictionaryPanel } from './components/DictionaryPanel'
import { EssaySprintView } from './components/EssaySprintView'
import { ImportArticleModal } from './components/ImportArticleModal'
import { ReadingToolbar } from './components/ReadingToolbar'
import { TopHeader, type ActiveTab } from './components/TopHeader'
import { VocabReviewView } from './components/VocabReviewView'
import { OFFLINE_ARTICLES } from './data/offlineArticles'
import { fetchRemoteDictionary, lookupLocalLexicon } from './engine/dictionaryService'
import { analyzeEtymology } from './engine/etymologyEngine'
import { fetchLivePeriodicalArticles } from './engine/feedService'
import { lemmatizeWord } from './engine/lemmatizer'
import {
  loadActiveArticleId,
  loadCachedFeedArticles,
  loadEssayProgress,
  loadImportedArticles,
  loadSavedFeedArticles,
  loadSettings,
  loadVocabList,
  saveActiveArticleId,
  saveCachedFeedArticles,
  saveEssayProgress,
  saveImportedArticles,
  saveSavedFeedArticles,
  saveSettings,
  saveVocabList,
} from './engine/storageService'
import type {
  Article,
  EssayProgressState,
  FeedTopic,
  LookupResult,
  LookupSelection,
  ReaderSettings,
  VocabItem,
} from './types'

function mergeSynonyms(localSyns?: string[], remoteSyns?: string[]): string[] {
  const seen = new Set<string>()
  const merged: string[] = []
  for (const list of [remoteSyns || [], localSyns || []]) {
    for (const item of list) {
      const clean = item.trim().toLowerCase()
      if (clean && !seen.has(clean)) {
        seen.add(clean)
        merged.push(clean)
      }
      if (merged.length >= 5) return merged
    }
  }
  return merged
}

export function App() {
  const [activeTab, setActiveTab] = useState<ActiveTab>('reader')
  const [settings, setSettings] = useState<ReaderSettings>(() => loadSettings())
  const [sidebarOpen, setSidebarOpen] = useState<boolean>(() =>
    typeof window !== 'undefined' ? window.innerWidth >= 1180 : true
  )
  const [importModalOpen, setImportModalOpen] = useState(false)

  // Articles state:
  // - feedArticles: latest refreshed feed list (rotates on refresh)
  // - savedFeedArticles: permanently auto-saved in localStorage once clicked; never removed unless user deletes
  // - importedArticles: user-pasted articles permanently saved in localStorage
  const [feedArticles, setFeedArticles] = useState<Article[]>(() =>
    loadCachedFeedArticles()
  )
  const [savedFeedArticles, setSavedFeedArticles] = useState<Article[]>(() =>
    loadSavedFeedArticles()
  )
  const [importedArticles, setImportedArticles] = useState<Article[]>(() =>
    loadImportedArticles()
  )
  const [activeFeedTopic, setActiveFeedTopic] = useState<FeedTopic>('all')
  const [isFetchingFeed, setIsFetchingFeed] = useState(false)
  const [feedNotice, setFeedNotice] = useState<string | null>(null)

  const savedFeedIds = useMemo(
    () => new Set(savedFeedArticles.map((a) => a.id)),
    [savedFeedArticles]
  )

  const allArticles = useMemo(() => {
    const map = new Map<string, Article>()
    for (const list of [
      OFFLINE_ARTICLES,
      savedFeedArticles,
      importedArticles,
      feedArticles,
    ]) {
      for (const a of list) {
        if (!map.has(a.id)) map.set(a.id, a)
      }
    }
    return [...map.values()]
  }, [savedFeedArticles, importedArticles, feedArticles])

  const [activeArticleId, setActiveArticleId] = useState<string>(() => {
    const saved = loadActiveArticleId()
    return saved || OFFLINE_ARTICLES[0].id
  })

  const activeArticle = useMemo(() => {
    return allArticles.find((a) => a.id === activeArticleId) || OFFLINE_ARTICLES[0]
  }, [allArticles, activeArticleId])

  const hasTranslation = useMemo(
    () => activeArticle.paragraphs.some((p) => Boolean(p.zh?.trim())),
    [activeArticle]
  )

  // Dictionary lookup state
  const [selection, setSelection] = useState<LookupSelection | null>(null)
  const [lookupResult, setLookupResult] = useState<LookupResult | null>(null)
  const lookupReqId = useRef(0)

  // Vocabulary notebook state
  const [vocabList, setVocabList] = useState<VocabItem[]>(() => loadVocabList())

  // 12-day Essay Sprint state (persisted in localStorage)
  const [essayProgress, setEssayProgress] = useState<EssayProgressState>(() =>
    loadEssayProgress()
  )

  const handleUpdateEssayProgress = useCallback(
    (updater: (prev: EssayProgressState) => EssayProgressState) => {
      setEssayProgress((prev) => {
        const next = updater(prev)
        saveEssayProgress(next)
        return next
      })
    },
    []
  )

  // Sync dark mode class & persist settings
  useEffect(() => {
    const root = document.documentElement
    if (settings.theme === 'night') {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    saveSettings(settings)
  }, [settings])

  useEffect(() => {
    saveActiveArticleId(activeArticle.id)
  }, [activeArticle.id])

  const updateSettings = useCallback((patch: Partial<ReaderSettings>) => {
    setSettings((prev) => ({ ...prev, ...patch }))
  }, [])

  // Perform lookup for either fixed phrase or single word
  const executeLookup = useCallback((sel: LookupSelection) => {
    const reqId = ++lookupReqId.current
    const showPhrase = Boolean(sel.matchedPhrase) && !sel.inspectingSingleWord

    if (showPhrase && sel.matchedPhrase) {
      setLookupResult({
        term: sel.matchedPhrase.phrase,
        lemma: sel.matchedPhrase.phrase.toLowerCase(),
        surface: sel.surfaceText,
        isPhrase: true,
        phraseEntry: sel.matchedPhrase,
        apiDefinitions: [],
        simpleSynonyms: sel.matchedPhrase.en
          .split(/[;,]/)
          .map((s) => s.trim())
          .filter(Boolean)
          .slice(0, 4),
        etymology: null,
        radarInfo: sel.radarInfo,
        isLoadingApi: false,
      })
      return
    }

    const rawWord = sel.clickedWord
      .replace(/[’']/g, "'")
      .replace(/^[^a-zA-Z]+|[^a-zA-Z]+$/g, '')
    const lemma = lemmatizeWord(rawWord)
    const { entry: localEntry } = lookupLocalLexicon(rawWord)
    const etymology = analyzeEtymology(rawWord) || analyzeEtymology(lemma)

    // Render local data immediately with zero latency
    setLookupResult({
      term: localEntry?.word || lemma || rawWord.toLowerCase(),
      lemma: lemma || rawWord.toLowerCase(),
      surface: rawWord,
      isPhrase: false,
      localEntry,
      apiDefinitions: [],
      simpleSynonyms: localEntry?.simpleSynonyms || [],
      etymology,
      radarInfo: sel.radarInfo,
      isLoadingApi: true,
    })

    // Parallel remote lookup: Free Dictionary API + Datamuse API
    const queryWord = lemma || rawWord.toLowerCase()
    fetchRemoteDictionary(queryWord).then((remote) => {
      if (lookupReqId.current !== reqId) return
      setLookupResult((prev) => {
        if (!prev) return prev
        return {
          ...prev,
          phonetic: remote.phonetic || prev.phonetic,
          audioUrl: remote.audioUrl,
          apiDefinitions: remote.definitions,
          simpleSynonyms: mergeSynonyms(
            prev.localEntry?.simpleSynonyms,
            remote.simpleSynonyms
          ),
          isLoadingApi: false,
          apiOffline: remote.offline,
        }
      })
    })
  }, [])

  const handleSelectToken = useCallback(
    (sel: LookupSelection) => {
      setSelection(sel)
      executeLookup(sel)
    },
    [executeLookup]
  )

  const handleSwitchPhraseOrWord = useCallback(() => {
    if (!selection || !selection.matchedPhrase) return
    const toggled: LookupSelection = {
      ...selection,
      inspectingSingleWord: !selection.inspectingSingleWord,
    }
    setSelection(toggled)
    executeLookup(toggled)
  }, [selection, executeLookup])

  const handleLookupRelatedWord = useCallback(
    (word: string) => {
      const clean = word.trim().split(/\s+/)[0]
      if (!clean) return
      const nextSel: LookupSelection = {
        paragraphId: selection?.paragraphId || '',
        startTokenIndex: selection?.startTokenIndex ?? -1,
        endTokenIndex: selection?.endTokenIndex ?? -1,
        clickedTokenIndex: selection?.clickedTokenIndex ?? -1,
        surfaceText: clean,
        clickedWord: clean,
        contextSentence: selection?.contextSentence || '',
        inspectingSingleWord: true,
      }
      setSelection(nextSel)
      executeLookup(nextSel)
    },
    [selection, executeLookup]
  )

  // Auto-save any freshly fetched feed article permanently into localStorage once clicked
  const handleSelectArticle = useCallback((article: Article) => {
    if (article.source === 'feed') {
      setSavedFeedArticles((prev) => {
        if (prev.some((a) => a.id === article.id)) return prev
        const archived: Article = { ...article, savedAt: Date.now() }
        const next = [archived, ...prev]
        saveSavedFeedArticles(next)
        return next
      })
    }
    setActiveArticleId(article.id)
    setSelection(null)
    setLookupResult(null)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const handleRefreshFeed = useCallback(
    async (topicOverride?: FeedTopic) => {
      const targetTopic = topicOverride ?? activeFeedTopic
      setIsFetchingFeed(true)
      setFeedNotice(null)
      const { articles, error } = await fetchLivePeriodicalArticles(targetTopic)
      setIsFetchingFeed(false)

      if (articles.length > 0) {
        setFeedArticles(articles)
        saveCachedFeedArticles(articles)
        setFeedNotice(`已拉取 ${articles.length} 篇 The Conversation 全文外刊，点开即自动永久保存。`)
      } else if (error) {
        setFeedNotice(error)
      }
    },
    [activeFeedTopic]
  )

  const handleSelectFeedTopic = useCallback(
    (topic: FeedTopic) => {
      setActiveFeedTopic(topic)
      void handleRefreshFeed(topic)
    },
    [handleRefreshFeed]
  )

  const handleDeleteSavedFeed = useCallback(
    (id: string) => {
      setSavedFeedArticles((prev) => {
        const next = prev.filter((a) => a.id !== id)
        saveSavedFeedArticles(next)
        return next
      })
      if (activeArticleId === id) {
        setActiveArticleId(OFFLINE_ARTICLES[0].id)
      }
    },
    [activeArticleId]
  )

  const handleImportArticle = useCallback((article: Article) => {
    setImportedArticles((prev) => {
      const next = [article, ...prev]
      saveImportedArticles(next)
      return next
    })
    setActiveArticleId(article.id)
    setActiveTab('reader')
    setSelection(null)
    setLookupResult(null)
    if (article.paragraphs.some((p) => Boolean(p.zh?.trim()))) {
      setSettings((prev) => ({ ...prev, bilingual: true }))
    }
  }, [])

  const handleDeleteImported = useCallback(
    (id: string) => {
      setImportedArticles((prev) => {
        const next = prev.filter((a) => a.id !== id)
        saveImportedArticles(next)
        return next
      })
      if (activeArticleId === id) {
        setActiveArticleId(OFFLINE_ARTICLES[0].id)
      }
    },
    [activeArticleId]
  )

  // Vocabulary notebook operations
  const currentVocabKey = lookupResult?.term.toLowerCase() || ''
  const isCurrentSaved = useMemo(
    () =>
      Boolean(currentVocabKey) &&
      vocabList.some((v) => v.term.toLowerCase() === currentVocabKey),
    [vocabList, currentVocabKey]
  )

  const handleToggleSaveVocab = useCallback(() => {
    if (!lookupResult || !selection) return
    const key = lookupResult.term.toLowerCase()

    setVocabList((prev) => {
      const exists = prev.some((v) => v.term.toLowerCase() === key)
      let next: VocabItem[]
      if (exists) {
        next = prev.filter((v) => v.term.toLowerCase() !== key)
      } else {
        const zhMeaning =
          lookupResult.isPhrase && lookupResult.phraseEntry
            ? lookupResult.phraseEntry.zh
            : lookupResult.localEntry?.zh ||
              lookupResult.apiDefinitions[0]?.definitions[0]?.definition ||
              '（见英英释义与词源拆解）'

        const newItem: VocabItem = {
          id: `vocab-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
          term: lookupResult.term,
          lemma: lookupResult.lemma,
          isPhrase: lookupResult.isPhrase,
          phonetic: lookupResult.phonetic,
          zh: zhMeaning,
          secondaryZh: lookupResult.localEntry?.secondaryZh,
          simpleSynonyms: lookupResult.simpleSynonyms,
          etymology: lookupResult.etymology,
          contextSentence: selection.contextSentence || lookupResult.surface,
          articleTitle: activeArticle.title,
          savedAt: Date.now(),
          mastered: false,
          reviewCount: 0,
        }
        next = [newItem, ...prev]
      }
      saveVocabList(next)
      return next
    })
  }, [lookupResult, selection, activeArticle.title])

  const handleToggleMastered = useCallback((id: string) => {
    setVocabList((prev) => {
      const next = prev.map((item) =>
        item.id === id
          ? {
              ...item,
              mastered: !item.mastered,
              reviewCount: item.reviewCount + 1,
            }
          : item
      )
      saveVocabList(next)
      return next
    })
  }, [])

  const handleDeleteVocab = useCallback((id: string) => {
    setVocabList((prev) => {
      const next = prev.filter((item) => item.id !== id)
      saveVocabList(next)
      return next
    })
  }, [])

  const unmasteredCount = useMemo(
    () => vocabList.filter((i) => !i.mastered).length,
    [vocabList]
  )

  return (
    <div className="min-h-screen flex flex-col">
      <TopHeader
        activeTab={activeTab}
        onTabChange={setActiveTab}
        theme={settings.theme}
        onToggleTheme={() =>
          updateSettings({ theme: settings.theme === 'day' ? 'night' : 'day' })
        }
        onOpenImport={() => setImportModalOpen(true)}
        onToggleSidebar={() => setSidebarOpen((o) => !o)}
        sidebarOpen={sidebarOpen}
        unmasteredCount={unmasteredCount}
        totalVocabCount={vocabList.length}
        essayCompletedDaysCount={essayProgress.completedDays.length}
      />

      {activeTab === 'reader' ? (
        <div className="mx-auto flex w-full max-w-[1480px] flex-1 items-start">
          <ArticleSidebar
            open={sidebarOpen}
            onClose={() => setSidebarOpen(false)}
            curatedArticles={OFFLINE_ARTICLES}
            feedArticles={feedArticles}
            savedFeedArticles={savedFeedArticles}
            importedArticles={importedArticles}
            savedFeedIds={savedFeedIds}
            activeArticleId={activeArticle.id}
            activeFeedTopic={activeFeedTopic}
            onSelectArticle={handleSelectArticle}
            onSelectFeedTopic={handleSelectFeedTopic}
            onRefreshFeed={handleRefreshFeed}
            isFetchingFeed={isFetchingFeed}
            feedNotice={feedNotice}
            onDeleteSavedFeed={handleDeleteSavedFeed}
            onDeleteImported={handleDeleteImported}
            onOpenImport={() => setImportModalOpen(true)}
          />

          <main className="min-w-0 flex-1">
            <ReadingToolbar
              settings={settings}
              hasTranslation={hasTranslation}
              onUpdateSettings={updateSettings}
            />

            <ArticleReader
              article={activeArticle}
              settings={settings}
              selection={selection}
              onSelectToken={handleSelectToken}
            />
          </main>

          <DictionaryPanel
            selection={selection}
            result={lookupResult}
            accent={settings.accent}
            onToggleAccent={() =>
              updateSettings({
                accent: settings.accent === 'en-GB' ? 'en-US' : 'en-GB',
              })
            }
            onClose={() => {
              setSelection(null)
              setLookupResult(null)
            }}
            onSwitchPhraseOrWord={handleSwitchPhraseOrWord}
            onLookupRelatedWord={handleLookupRelatedWord}
            isSaved={isCurrentSaved}
            onToggleSave={handleToggleSaveVocab}
          />
        </div>
      ) : activeTab === 'review' ? (
        <div className="flex-1">
          <VocabReviewView
            items={vocabList}
            accent={settings.accent}
            onToggleMastered={handleToggleMastered}
            onDeleteItem={handleDeleteVocab}
            onGoToReader={() => setActiveTab('reader')}
          />
        </div>
      ) : (
        <div className="flex-1">
          <EssaySprintView
            progress={essayProgress}
            accent={settings.accent}
            onToggleAccent={() =>
              updateSettings({
                accent: settings.accent === 'en-GB' ? 'en-US' : 'en-GB',
              })
            }
            onUpdateProgress={handleUpdateEssayProgress}
          />
        </div>
      )}

      <ImportArticleModal
        open={importModalOpen}
        onClose={() => setImportModalOpen(false)}
        onImport={handleImportArticle}
      />
    </div>
  )
}

export default App
