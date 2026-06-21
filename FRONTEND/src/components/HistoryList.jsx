import { Trash2, History as HistoryIcon, FileSearch } from 'lucide-react'
import { getFeatureById } from '../constants/features'
import { formatRelativeTime } from '../utils/formatDate'

export default function HistoryList({ history, onSelect, onClear, activeId }) {
  return (
    <div className="flex flex-col gap-2 flex-1 min-h-0">
      <div className="flex items-center justify-between px-1 mb-1">
        <p className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold flex items-center gap-1.5">
          <HistoryIcon size={12} />
          History
        </p>
        {history.length > 0 && (
          <button
            onClick={onClear}
            className="flex items-center gap-1 text-[11px] text-gray-500 hover:text-red-400 transition-colors"
          >
            <Trash2 size={12} />
            Clear
          </button>
        )}
      </div>

      <div className="flex-1 min-h-0 overflow-y-auto flex flex-col gap-1.5 pr-1">
        {history.length === 0 ? (
          <div className="flex flex-col items-center justify-center text-center py-10 px-3 text-gray-600">
            <FileSearch size={22} className="mb-2 opacity-50" />
            <p className="text-xs">No history yet</p>
          </div>
        ) : (
          history.map((item) => {
            const feature = getFeatureById(item.feature)
            const isActive = activeId === item.id
            return (
              <button
                key={item.id}
                onClick={() => onSelect(item)}
                className={`text-left px-3 py-2 rounded-lg transition-all border ${
                  isActive
                    ? 'bg-base-700 border-base-500'
                    : 'border-transparent hover:bg-base-800'
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-0.5">
                  <span className="text-[11px] font-medium text-accent-400 truncate">
                    {feature?.label || item.feature}
                  </span>
                  <span className="text-[10px] text-gray-600 shrink-0">
                    {formatRelativeTime(item.timestamp)}
                  </span>
                </div>
                <p className="text-xs text-gray-400 truncate">{item.input}</p>
              </button>
            )
          })
        )}
      </div>
    </div>
  )
}