export default function DemoBanner() {
  return (
    <div className="bg-amber-500/10 border-b border-amber-500/20 backdrop-blur-md text-center py-2 relative z-[60]">
      <div className="flex items-center justify-center gap-2 text-xs font-medium tracking-wide text-amber-200 animate-pulse">
        <span className="text-sm">⚠️</span>
        <span>THIS IS A DEMO VERSION CREATED TO SHOWCASE HOW THE SCREENS AND EXPERIENCE WILL LOOK DURING PRODUCTION. ALL CONTENT IS SAMPLE DATA.</span>
      </div>
    </div>
  )
}
