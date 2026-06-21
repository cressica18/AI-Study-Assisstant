import { Sparkles, Loader2 } from 'lucide-react'
import { getFeatureById } from '../constants/features'

export default function InputPanel({
  selectedFeature,
  text,
  onTextChange,
  targetLanguage,
  onTargetLanguageChange,
  onGenerate,
  isLoading,
}) {
  const feature = getFeatureById(selectedFeature)
  const isTranslate = selectedFeature === 'translate_text'

  const canSubmit = text.trim().length > 0 && (!isTranslate || targetLanguage.trim().length > 0) && !isLoading

  const handleKeyDown = (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter' && canSubmit) {
      onGenerate()
    }
  }

  return (
    <div className="bg-base-800/60 border border-base-700 rounded-2xl shadow-card p-5 backdrop-blur-md">
      <div className="flex items-center justify-between mb-3">
        <div>
          <h2 className="text-sm font-semibold text-white">{feature?.label}</h2>
          <p className="text-xs text-gray-500">{feature?.description}</p>
        </div>
      </div>

      <textarea
        value={text}
        onChange={(e) => onTextChange(e.target.value)}
        onKeyDown={handleKeyDown}
        placeholder="Enter your text, topic, or content here..."
        rows={8}
        className="w-full resize-none bg-base-900 border border-base-600 rounded-xl px-4 py-3 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-accent-500/40 focus:border-accent-500/50 transition-all"
      />

      {isTranslate && (
        <div className="mt-3 animate-fade-in">
          <label className="block text-xs font-medium text-gray-400 mb-1.5">
            Target Language
          </label>
          <input
            type="text"
            value={targetLanguage}
            onChange={(e) => onTargetLanguageChange(e.target.value)}
            placeholder="e.g. Hindi, Spanish, French"
            className="w-full bg-base-900 border border-base-600 rounded-xl px-4 py-2.5 text-sm text-gray-200 placeholder-gray-600 focus:outline-none focus:ring-2 focus:ring-accent-500/40 focus:border-accent-500/50 transition-all"
          />
        </div>
      )}

      <div className="flex items-center justify-between mt-4">
        <p className="text-[11px] text-gray-600">
          {text.trim().length} characters
        </p>
        <button
          onClick={onGenerate}
          disabled={!canSubmit}
          className="flex items-center gap-2 bg-accent-600 hover:bg-accent-500 disabled:bg-base-700 disabled:text-gray-500 disabled:cursor-not-allowed text-white text-sm font-medium px-5 py-2.5 rounded-xl transition-all shadow-glow disabled:shadow-none"
        >
          {isLoading ? (
            <>
              <Loader2 size={16} className="animate-spin" />
              Generating
            </>
          ) : (
            <>
              <Sparkles size={16} />
              Generate
            </>
          )}
        </button>
      </div>
    </div>
  )
}