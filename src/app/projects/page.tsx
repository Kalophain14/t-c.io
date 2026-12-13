import { featuredProject, projects } from '@/lib/projects'

export const metadata = {
  title: 'Projects',
  description: 'Software projects by Temoso Chueu, including capiTech, BankCore API, and t-c.io.',
}

export default function ProjectsPage() {
  return (
    <div className="mx-auto max-w-5xl px-5 py-16 sm:px-8 md:py-24">
      <h1 className="font-serif text-3xl tracking-tight sm:text-4xl">Projects</h1>
      <section id="capitech" aria-labelledby="capitech-title" className="mt-10 scroll-mt-24 border-y border-border py-8 sm:mt-14">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 id="capitech-title" className="font-serif text-3xl tracking-tight"><span className="portfolio-highlight">{featuredProject.name}</span></h2>
          <span className="text-sm text-muted-foreground">{featuredProject.status}</span>
        </div>
        <p className="mt-4 max-w-xl text-lg leading-relaxed">{featuredProject.description}</p>
        <div className="mt-7 grid gap-5 sm:grid-cols-2 sm:gap-8">
          <div>
            <h3 className="font-semibold">Hardware coverage</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{featuredProject.hardwareScope}</p>
          </div>
          <div>
            <h3 className="font-semibold">Knowledge base</h3>
            <p className="mt-2 leading-relaxed text-muted-foreground">{featuredProject.knowledgeBase}</p>
          </div>
        </div>
        <div className="mt-7">
          <h3 className="font-semibold">Business objectives</h3>
          <ul className="mt-2 list-disc space-y-1 pl-5 leading-relaxed text-muted-foreground">
            {featuredProject.objectives.map((objective) => (
              <li key={objective}>{objective}</li>
            ))}
          </ul>
        </div>
      </section>

      <section id="past-work" aria-labelledby="past-work-title" className="mt-12 scroll-mt-24 sm:mt-16">
        <h2 id="past-work-title" className="font-serif text-2xl">Past work</h2>
        <ul className="mt-4 divide-y divide-border">
          {projects.map((project) => (
            <li key={project.name} className="grid gap-3 py-6 sm:grid-cols-[1fr_2fr_auto] sm:items-start sm:gap-8">
              <div>
                <h3 className="font-semibold">{project.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{project.technology}</p>
              </div>
              <p className="max-w-md leading-relaxed text-muted-foreground">{project.description}</p>
              <a href={project.source} aria-label={`View ${project.name} source on GitHub`} className="justify-self-start text-sm font-medium underline underline-offset-4">
                GitHub <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
