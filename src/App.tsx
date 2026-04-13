import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import MattLabPage from "./MattLabPage"

interface Project {
  title: string
  description: string
  tags: string[]
  url?: string
  internalPath?: string
}

const projects: Project[] = [
  {
    title: "Church Fitness website",
    description: "A website for a local community gym",
    tags: ["React", "Tailwind", "Vite"],
    url: "https://church-street-fitness-website.vercel.app",
  },
  {
    title: "MattLab",
    description: "A personal health dashboard tracking body composition, nutrition, and workouts — with a companion Android app",
    tags: ["Next.js", "TypeScript", "Prisma", "Tailwind", "Android", "Jetpack Compose"],
    url: "https://fitness-dashboard-swart.vercel.app/",
  },
  {
    title: "MattLab Android App",
    description: "Companion Android app for MattLab — track workouts, log meals with AI photo analysis, and monitor body composition on the go",
    tags: ["Jetpack Compose", "Kotlin", "Material 3", "Claude AI"],
    internalPath: "/mattlab",
  },
]

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="group bg-white border border-gray-200 rounded-2xl p-6 flex flex-col gap-4 hover:shadow-md transition-shadow duration-200">
      <div className="flex items-start justify-between gap-4">
        <h2 className="text-lg font-semibold leading-snug">
          {project.url ? (
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-600 hover:text-blue-800 hover:underline transition-colors"
            >
              {project.title}
            </a>
          ) : project.internalPath ? (
            <Link
              to={project.internalPath}
              className="text-blue-600 hover:text-blue-800 hover:underline transition-colors"
            >
              {project.title}
            </Link>
          ) : (
            <span className="text-gray-900">{project.title}</span>
          )}
        </h2>
      </div>
      <p className="text-sm text-gray-500 leading-relaxed flex-1">
        {project.description}
      </p>
      <div className="flex flex-wrap gap-2">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="text-xs font-medium bg-gray-100 text-gray-600 rounded-full px-3 py-1"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  )
}

function HomePage() {
  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-4xl mx-auto px-6 py-16">

        {/* Header */}
        <header className="mb-14">
          <p className="text-sm font-medium text-blue-600 tracking-wide uppercase mb-3">
            MattsVibes.com
          </p>
          <h1 className="text-4xl font-bold text-gray-900 tracking-tight mb-4">
            Matt's Vibe Coding Projects
          </h1>
          <p className="text-gray-500 text-lg max-w-xl">
            A collection of vibe-coded apps built for fun, learning and utility.
          </p>
        </header>

        {/* Project grid */}
        <main>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            {projects.map((project) => (
              <ProjectCard key={project.title} project={project} />
            ))}
          </div>
        </main>

        {/* Footer */}
        <footer className="mt-16 pt-8 border-t border-gray-200">
          <p className="text-sm text-gray-400">
            Built with React + Tailwind · {new Date().getFullYear()}
          </p>
        </footer>

      </div>
    </div>
  )
}

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/mattlab" element={<MattLabPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default App
