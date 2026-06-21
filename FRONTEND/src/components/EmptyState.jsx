import { Sparkles } from 'lucide-react'

export default function EmptyState() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 px-6 animate-fade-in">
      <div className="w-14 h-14 rounded-2xl bg-accent-500/10 border border-accent-500/20 flex items-center justify-center mb-5">
        <Sparkles size={24} className="text-accent-400" />
      </div>
      <h3 className="text-lg font-semibold text-gray-200 mb-2">
        No response yet
      </h3>
      <p className="text-sm text-gray-500 max-w-sm leading-relaxed">
        Choose a feature from the sidebar, enter your text below, and generate
        an AI-powered response to see it appear here.
      </p>
    </div>
  )
}