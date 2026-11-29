// ==============================================================================
// 💀 Skeleton Loading สำหรับหน้าหลัก Landing Page (/)
// แสดงทันทีระหว่างรอ JS hydrate / Supabase auth check
// ==============================================================================
export default function HomeLoading() {
  return (
    <div className="min-h-screen bg-slate-50/70 font-sans flex flex-col animate-pulse">

      {/* ============================================================ */}
      {/* Header / Navbar Skeleton                                     */}
      {/* ============================================================ */}
      <header className="bg-white border-b border-slate-200/80 sticky top-0 z-50 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 h-18 flex items-center justify-between py-3">
          {/* Logo + Brand */}
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-2xl bg-amber-100" />
            <div className="hidden sm:block space-y-1.5">
              <div className="h-4 w-32 bg-slate-200 rounded-md" />
              <div className="h-3 w-24 bg-slate-100 rounded-md" />
            </div>
          </div>

          {/* Nav links */}
          <div className="hidden lg:flex items-center gap-5">
            {[80, 72, 68, 80, 96].map((w, i) => (
              <div key={i} className={`h-3.5 bg-slate-200 rounded-md`} style={{ width: w }} />
            ))}
          </div>

          {/* CTA button */}
          <div className="h-9 w-36 bg-blue-100 rounded-xl" />
        </div>
      </header>

      {/* ============================================================ */}
      {/* Hero Section Skeleton (split 60/40)                          */}
      {/* ============================================================ */}
      <section className="bg-gradient-to-br from-slate-900 to-blue-950 py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-5 gap-10 items-center">
          {/* Left text block */}
          <div className="lg:col-span-3 space-y-5">
            <div className="h-5 w-48 bg-white/10 rounded-full" />
            <div className="space-y-3">
              <div className="h-10 w-72 bg-white/20 rounded-xl" />
              <div className="h-10 w-80 bg-blue-400/20 rounded-xl" />
            </div>
            <div className="space-y-2">
              <div className="h-4 w-full max-w-sm bg-white/10 rounded-md" />
              <div className="h-4 w-5/6 max-w-sm bg-white/10 rounded-md" />
            </div>
            {/* Search bar skeleton */}
            <div className="mt-6 flex gap-3 max-w-md">
              <div className="flex-1 h-12 bg-white/10 rounded-2xl border border-white/20" />
              <div className="h-12 w-28 bg-blue-500/30 rounded-2xl" />
            </div>
          </div>

          {/* Right login card */}
          <div className="lg:col-span-2 bg-white rounded-3xl p-6 space-y-4 shadow-2xl">
            <div className="text-center space-y-1.5">
              <div className="h-5 w-48 bg-slate-200 rounded-lg mx-auto" />
              <div className="h-3 w-32 bg-slate-100 rounded-md mx-auto" />
            </div>
            <div className="h-11 bg-slate-100 rounded-xl" />
            <div className="h-11 bg-slate-100 rounded-xl" />
            <div className="h-11 bg-blue-100 rounded-xl" />
            <div className="h-px bg-slate-100" />
            <div className="h-11 bg-slate-800/10 rounded-xl" />
          </div>
        </div>
      </section>

      {/* ============================================================ */}
      {/* Service Cards Section Skeleton                               */}
      {/* ============================================================ */}
      <section className="py-14 px-4 sm:px-6 bg-white">
        <div className="max-w-7xl mx-auto space-y-8">
          <div className="text-center space-y-2">
            <div className="h-7 w-72 bg-slate-200 rounded-xl mx-auto" />
            <div className="h-4 w-56 bg-slate-100 rounded-md mx-auto" />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            {[1, 2, 3].map((i) => (
              <div key={i} className="bg-slate-50 rounded-3xl border border-slate-200 p-6 space-y-4">
                <div className="w-12 h-12 rounded-2xl bg-slate-200" />
                <div className="h-5 w-32 bg-slate-200 rounded-lg" />
                <div className="space-y-2">
                  <div className="h-3 w-full bg-slate-100 rounded" />
                  <div className="h-3 w-4/5 bg-slate-100 rounded" />
                </div>
                <div className="h-9 bg-slate-200 rounded-xl" />
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  )
}
