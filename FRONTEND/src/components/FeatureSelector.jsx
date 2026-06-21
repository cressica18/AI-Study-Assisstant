import { FEATURES } from '../constants/features'

export default function FeatureSelector({ selectedFeature, onSelect }) {
  return (
    <div className="flex flex-col gap-1.5">
      <p className="text-[11px] uppercase tracking-wider text-gray-500 font-semibold px-1 mb-1">
        Features
      </p>
      {FEATURES.map((feature) => {
        const Icon = feature.icon
        const isActive = selectedFeature === feature.id
        return (
          <button
            key={feature.id}
            onClick={() => onSelect(feature.id)}
            className={`group flex items-center gap-3 px-3 py-2.5 rounded-xl text-left transition-all duration-150 ${
              isActive
                ? 'bg-accent-500/15 border border-accent-500/30 shadow-glow'
                : 'border border-transparent hover:bg-base-700/60'
            }`}
          >
            <div
              className={`flex items-center justify-center w-8 h-8 rounded-lg shrink-0 transition-colors ${
                isActive
                  ? 'bg-accent-500 text-white'
                  : 'bg-base-700 text-gray-400 group-hover:text-gray-200'
              }`}
            >
              <Icon size={16} />
            </div>
            <div className="min-w-0">
              <p
                className={`text-sm font-medium truncate ${
                  isActive ? 'text-white' : 'text-gray-300'
                }`}
              >
                {feature.label}
              </p>
              <p className="text-[11px] text-gray-500 truncate">
                {feature.description}
              </p>
            </div>
          </button>
        )
      })}
    </div>
  )
}