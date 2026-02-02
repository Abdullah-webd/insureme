export default function BackgroundAmbience() {
  return (
    <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-indigo-600/20 rounded-full blur-3xl opacity-50 mix-blend-screen animate-float"></div>
      <div
        className="absolute bottom-0 right-1/4 w-[30rem] h-[30rem] bg-violet-600/10 rounded-full blur-3xl opacity-40 mix-blend-screen animate-float"
        style={{ animationDelay: '2s' }}
      ></div>
      <div
        className="absolute top-1/3 right-10 w-64 h-64 bg-cyan-500/10 rounded-full blur-3xl opacity-30 mix-blend-screen animate-float"
        style={{ animationDelay: '4s' }}
      ></div>
    </div>
  )
}
