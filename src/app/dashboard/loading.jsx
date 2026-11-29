// ==============================================================================
// 💀 Skeleton Loading สำหรับหน้า User Dashboard (/dashboard)
// Next.js 16 App Router: loading.jsx ทำงานอัตโนมัติระหว่างรอ Server Component
// ==============================================================================
export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-slate-50 font-sans animate-pulse">

      {/* ============================================================ */}
      {/* Navbar Skeleton                                              */}
      {/* ============================================================ */}
      <div className="bg-white border-b border-slate-200/80 sticky top-0 z-40">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          {/* Logo + Brand */}
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-xl bg-slate-200" />
              <div className="space-y-1.5 hidden sm:block">
                <div className="h-3.5 w-28 bg-slate-200 rounded-md" />
                <div className="h-2.5 w-20 bg-slate-100 rounded-md" />
              </div>
            </div>
            {/* Nav items */}
            <div className="hidden md:flex items-center gap-2 pl-2 border-l border-slate-200">
              <div className="h-7 w-20 bg-slate-100 rounded-lg" />
              <div className="h-7 w-32 bg-slate-100 rounded-lg" />
            </div>
          </div>
          {/* Profile */}
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-slate-200" />
            <div className="hidden sm:block space-y-1">
              <div className="h-3 w-20 bg-slate-200 rounded-md" />
              <div className="h-2.5 w-12 bg-slate-100 rounded-md" />
            </div>
            <div className="w-8 h-8 rounded-xl bg-slate-100 ml-2" />
            <div className="w-8 h-8 rounded-xl bg-slate-100" />
          </div>
        </div>
      </div>

      {/* ============================================================ */}
      {/* Main Content                                                 */}
      {/* ============================================================ */}
      <main className="max-w-6xl mx-auto px-4 py-8 space-y-8">

        {/* Welcome Header Skeleton */}
        <div className="space-y-1.5">
          <div className="h-7 w-64 bg-slate-300 rounded-xl" />
          <div className="h-4 w-72 bg-slate-200 rounded-lg" />
        </div>

        {/* 3 KPI Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {[
            { iconBg: 'bg-blue-100', w: 'w-24' },
            { iconBg: 'bg-amber-100', w: 'w-28' },
            { iconBg: 'bg-emerald-100', w: 'w-24' },
          ].map((card, i) => (
            <div
              key={i}
              className="bg-white p-5 rounded-2xl border border-slate-200/80 shadow-sm flex items-center gap-4"
            >
              <div className={`w-12 h-12 rounded-xl ${card.iconBg} shrink-0`} />
              <div className="space-y-2 flex-1">
                <div className={`h-3 ${card.w} bg-slate-200 rounded-md`} />
                <div className="h-7 w-10 bg-slate-300 rounded-lg" />
              </div>
            </div>
          ))}
        </div>

        {/* Two-column layout: Form left, Tracker right (on larger screens) */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">

          {/* New Ticket Form Skeleton (wider left column) */}
          <div className="lg:col-span-3 bg-white rounded-2xl border border-slate-200/80 shadow-sm p-6 space-y-5">
            {/* Section Title */}
            <div className="space-y-1.5 pb-4 border-b border-slate-100">
              <div className="h-5 w-48 bg-slate-300 rounded-lg" />
              <div className="h-3.5 w-72 bg-slate-100 rounded-md" />
            </div>

            {/* Form fields */}
            <div className="space-y-4">
              {/* Title input */}
              <div className="space-y-1.5">
                <div className="h-3 w-24 bg-slate-200 rounded" />
                <div className="h-10 bg-slate-100 rounded-xl w-full" />
              </div>

              {/* Category select */}
              <div className="space-y-1.5">
                <div className="h-3 w-28 bg-slate-200 rounded" />
                <div className="h-10 bg-slate-100 rounded-xl w-full" />
              </div>

              {/* Major select */}
              <div className="space-y-1.5">
                <div className="h-3 w-32 bg-slate-200 rounded" />
                <div className="h-10 bg-slate-100 rounded-xl w-full" />
              </div>

              {/* Textarea */}
              <div className="space-y-1.5">
                <div className="h-3 w-20 bg-slate-200 rounded" />
                <div className="h-28 bg-slate-100 rounded-xl w-full" />
              </div>

              {/* Anonymous toggle */}
              <div className="h-12 bg-slate-50 rounded-xl border border-slate-200 w-full" />

              {/* Submit button */}
              <div className="h-11 bg-blue-100 rounded-xl w-full" />
            </div>
          </div>

          {/* Ticket Tracker + List (right column) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Tracker Box */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 space-y-4">
              <div className="h-5 w-36 bg-slate-300 rounded-lg" />
              <div className="h-10 bg-slate-100 rounded-xl w-full" />
              <div className="h-10 bg-blue-100 rounded-xl w-full" />
            </div>

            {/* Ticket History List */}
            <div className="bg-white rounded-2xl border border-slate-200/80 shadow-sm p-5 space-y-4">
              <div className="flex items-center justify-between">
                <div className="h-5 w-36 bg-slate-300 rounded-lg" />
                <div className="h-5 w-10 bg-slate-100 rounded-full" />
              </div>

              {/* Ticket rows */}
              {[1, 2, 3].map((i) => (
                <div
                  key={i}
                  className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <div className="h-3.5 w-32 bg-slate-300 rounded-md" />
                    <div className="h-5 w-16 bg-slate-200 rounded-full" />
                  </div>
                  <div className="h-3 w-48 bg-slate-200 rounded-md" />
                  <div className="h-3 w-24 bg-slate-100 rounded-md" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}
