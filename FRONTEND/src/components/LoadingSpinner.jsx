export default function LoadingSpinner({ label = 'Generating response' }) {
  return (
    <div className="flex flex-col items-center justify-center gap-4 py-16 animate-fade-in">
      <div className="relative w-12 h-12">
        <div className="absolute inset-0 rounded-full border-2 border-base-600"></div>
        <div className="absolute inset-0 rounded-full border-2 border-transparent border-t-accent-500 animate-spin-slow"></div>
      </div>
      <p className="text-sm text-gray-400 tracking-wide">{label}...</p>
    </div>
  )
}