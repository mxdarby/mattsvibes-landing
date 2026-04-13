import { Link } from "react-router-dom"

const screenshots = [
  {
    src: "/mattlab/01-home-dashboard.jpeg",
    title: "Home",
    description: "Daily calorie & protein targets with a workout calendar showing strength and cardio sessions",
  },
  {
    src: "/mattlab/02-recent-workouts.jpeg",
    title: "Recent Workouts",
    description: "Workout history with type badges, durations, and dates at a glance",
  },
  {
    src: "/mattlab/03-body-comp-stats.jpeg",
    title: "Body Composition",
    description: "DEXA-sourced stats — lean mass, fat mass, weight — with trend charts over time",
  },
  {
    src: "/mattlab/04-body-comp-charts.jpeg",
    title: "Advanced Metrics",
    description: "Fat mass %, ALMI, and visceral fat tracked against clinical reference ranges",
  },
  {
    src: "/mattlab/05-nutrition-trends.jpeg",
    title: "Nutrition Trends",
    description: "Daily protein intake and energy surplus/deficit with 14-day moving averages",
  },
  {
    src: "/mattlab/06-meal-log.jpeg",
    title: "Meal Log",
    description: "Collapsible daily view showing total calories and protein for each day",
  },
  {
    src: "/mattlab/07-meal-log-expanded.jpeg",
    title: "Meal Breakdown",
    description: "Tap a day to see individual meals with full macro breakdowns",
  },
  {
    src: "/mattlab/08-meal-detail.jpeg",
    title: "Meal Detail",
    description: "AI-analyzed ingredients from a meal photo with per-item macros",
  },
]

export default function MattLabPage() {
  return (
    <div className="min-h-screen bg-gray-950">
      {/* Hero */}
      <div className="relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/10 via-transparent to-purple-500/10" />
        <div className="relative max-w-5xl mx-auto px-6 pt-12 pb-16">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-sm text-gray-400 hover:text-white transition-colors mb-8"
          >
            <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" strokeWidth={2} stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
            Back to all projects
          </Link>

          <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-6">
            <div className="flex-1">
              <p className="text-sm font-medium text-cyan-400 tracking-wide uppercase mb-2">
                Android App
              </p>
              <h1 className="text-4xl sm:text-5xl font-bold text-white tracking-tight mb-3">
                MattLab
              </h1>
              <p className="text-gray-400 text-lg max-w-xl leading-relaxed">
                A personal health dashboard that tracks body composition from DEXA scans,
                logs meals with AI-powered photo analysis, and monitors workouts &mdash;
                all in a dark glassmorphic interface.
              </p>
            </div>
          </div>

          {/* Tech stack pills */}
          <div className="flex flex-wrap gap-2 mt-6">
            {["Jetpack Compose", "Kotlin", "Material 3", "Next.js API", "Claude AI", "Prisma", "DEXA"].map((tag) => (
              <span
                key={tag}
                className="text-xs font-medium bg-white/5 text-gray-300 border border-white/10 rounded-full px-3 py-1"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Screenshot gallery */}
      <div className="max-w-5xl mx-auto px-6 pb-20">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-6">
          {screenshots.map((shot, i) => (
            <div key={i} className="group">
              {/* Phone frame */}
              <div className="relative rounded-[2rem] overflow-hidden bg-gray-900 border border-white/10 shadow-2xl shadow-black/40 group-hover:border-white/20 transition-all duration-300">
                {/* Notch */}
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-24 h-5 bg-gray-950 rounded-b-2xl z-10" />
                {/* Screenshot */}
                <img
                  src={shot.src}
                  alt={shot.title}
                  className="w-full aspect-[9/19.5] object-cover object-top"
                  loading={i < 4 ? "eager" : "lazy"}
                />
              </div>
              {/* Caption */}
              <div className="mt-3 px-1">
                <h3 className="text-sm font-semibold text-white">{shot.title}</h3>
                <p className="text-xs text-gray-500 leading-relaxed mt-0.5">{shot.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Footer */}
      <footer className="border-t border-white/5 py-8">
        <p className="text-center text-sm text-gray-600">
          Built with Jetpack Compose + Next.js &middot; {new Date().getFullYear()}
        </p>
      </footer>
    </div>
  )
}
