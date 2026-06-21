import { GraduationCap } from 'lucide-react'
import FeatureSelector from './FeatureSelector'
import HistoryList from './HistoryList'

export default function Sidebar({
  selectedFeature,
  onSelectFeature,
  history,
  onSelectHistory,
  onClearHistory,
  activeHistoryId,
}) {
  return (
    <aside className="w-72 shrink-0 h-screen bg-base-900/80 border-r border-base-700 flex flex-col backdrop-blur-xl">
      <div className="flex items-center gap-2.5 px-5 py-5 border-b border-base-700">
        <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-accent-500 to-accent-600 flex items-center justify-center shadow-glow">
          <GraduationCap size={18} className="text-white" />
        </div>
        <div>
          <h1 className="text-sm font-bold text-white leading-tight">
            AI Study Assistant
          </h1>
          <p className="text-[11px] text-gray-500">Powered by Gemini 2.5 Flash</p>
        </div>
      </div>

      <div className="flex-1 min-h-0 flex flex-col px-3 py-4">
        <div className="shrink-0 max-h-[45%] overflow-y-auto pr-1">
          <FeatureSelector
            selectedFeature={selectedFeature}
            onSelect={onSelectFeature}
          />
        </div>

        <div className="h-px bg-base-700 mx-1 my-4 shrink-0" />

        <div className="flex-1 min-h-0">
          <HistoryList
            history={history}
            onSelect={onSelectHistory}
            onClear={onClearHistory}
            activeId={activeHistoryId}
          />
        </div>
      </div>
    </aside>
  )
}