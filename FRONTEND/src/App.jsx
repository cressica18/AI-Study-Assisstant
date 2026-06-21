import { useState } from 'react'
import Sidebar from './components/Sidebar'
import InputPanel from './components/InputPanel'
import ResponseCard from './components/ResponseCard'
import EmptyState from './components/EmptyState'
import LoadingSpinner from './components/LoadingSpinner'
import ErrorBanner from './components/ErrorBanner'
import { generateContent } from './api/generateService'
import { useHistory } from './hooks/useHistory'

export default function App() {
  const [selectedFeature, setSelectedFeature] = useState('explain_concept')
  const [text, setText] = useState('')
  const [targetLanguage, setTargetLanguage] = useState('')
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState(null)
  const [result, setResult] = useState(null)
  const [activeHistoryId, setActiveHistoryId] = useState(null)

  const { history, addEntry, clearHistory } = useHistory()

  const handleSelectFeature = (featureId) => {
    setSelectedFeature(featureId)
    setError(null)
  }

  const handleGenerate = async () => {
    if (!text.trim()) return
    if (selectedFeature === 'translate_text' && !targetLanguage.trim()) {
      setError('Please enter a target language for translation.')
      return
    }

    setIsLoading(true)
    setError(null)
    setActiveHistoryId(null)

    try {
      const data = await generateContent({
        feature: selectedFeature,
        text: text.trim(),
        targetLanguage: targetLanguage.trim() || null,
      })

      setResult({
        feature: data.feature,
        response: data.response,
        timestamp: new Date().toISOString(),
      })

      addEntry({
        feature: data.feature,
        input: text.trim(),
        output: data.response,
        targetLanguage: selectedFeature === 'translate_text' ? targetLanguage.trim() : null,
      })
    } catch (err) {
      setError(err.message)
      setResult(null)
    } finally {
      setIsLoading(false)
    }
  }

  const handleSelectHistory = (item) => {
    setSelectedFeature(item.feature)
    setText(item.input)
    setTargetLanguage(item.targetLanguage || '')
    setResult({
      feature: item.feature,
      response: item.output,
      timestamp: item.timestamp,
    })
    setActiveHistoryId(item.id)
    setError(null)
  }

  const handleClearHistory = () => {
    clearHistory()
    setActiveHistoryId(null)
  }

  return (
    <div className="flex min-h-screen bg-base-950">
      <div className="hidden md:block">
        <Sidebar
          selectedFeature={selectedFeature}
          onSelectFeature={handleSelectFeature}
          history={history}
          onSelectHistory={handleSelectHistory}
          onClearHistory={handleClearHistory}
          activeHistoryId={activeHistoryId}
        />
      </div>

      <main className="flex-1 min-w-0 flex flex-col">
        <div className="md:hidden border-b border-base-700 px-4 py-3 bg-base-900/80 backdrop-blur-xl sticky top-0 z-10">
          <h1 className="text-sm font-bold text-white">AI Study Assistant</h1>
        </div>

        <div className="flex-1 overflow-y-auto">
          <div className="max-w-3xl mx-auto px-4 md:px-8 py-8 flex flex-col gap-6">
            <InputPanel
              selectedFeature={selectedFeature}
              text={text}
              onTextChange={setText}
              targetLanguage={targetLanguage}
              onTargetLanguageChange={setTargetLanguage}
              onGenerate={handleGenerate}
              isLoading={isLoading}
            />

            <ErrorBanner message={error} onDismiss={() => setError(null)} />

            {isLoading && <LoadingSpinner />}

            {!isLoading && result && (
              <ResponseCard
                feature={result.feature}
                response={result.response}
                timestamp={result.timestamp}
              />
            )}

            {!isLoading && !result && !error && <EmptyState />}
          </div>
        </div>

        <div className="md:hidden border-t border-base-700 bg-base-900/90 backdrop-blur-xl px-3 py-2 sticky bottom-0">
          <p className="text-[11px] text-center text-gray-600">
            Switch features and history from desktop view
          </p>
        </div>
      </main>
    </div>
  )
}