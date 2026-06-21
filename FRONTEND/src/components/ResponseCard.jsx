import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import { FileOutput } from 'lucide-react'
import CopyButton from './CopyButton'
import { getFeatureById } from '../constants/features'
import { formatFullDate } from '../utils/formatDate'

export default function ResponseCard({ feature, response, timestamp }) {
  const featureMeta = getFeatureById(feature)

  return (
    <div className="bg-base-800/60 border border-base-700 rounded-2xl shadow-card p-5 backdrop-blur-md animate-fade-in">
      <div className="flex items-center justify-between mb-4 pb-4 border-b border-base-700">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-lg bg-accent-500/15 border border-accent-500/30 flex items-center justify-center">
            <FileOutput size={15} className="text-accent-400" />
          </div>
          <div>
            <p className="text-sm font-semibold text-white">
              {featureMeta?.label || feature}
            </p>
            {timestamp && (
              <p className="text-[11px] text-gray-500">
                {formatFullDate(timestamp)}
              </p>
            )}
          </div>
        </div>
        <CopyButton text={response} />
      </div>

      <div className="markdown-body">
        <ReactMarkdown remarkPlugins={[remarkGfm]}>{response}</ReactMarkdown>
      </div>
    </div>
  )
}