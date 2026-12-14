import Link from 'next/link'
import { featuredProject, projects } from '@/lib/projects'

export const metadata = {
  title: 'Projects',
  description: 'Temoso Chueu’s portfolio projects, including capiTech with Comfort, a two-zone AWS lab, and BankCore API.',
}

export default function ProjectsPage() {
  return (
    <div className="px-5 py-16 sm:px-8 md:py-24">
      <h1 className="font-serif text-3xl tracking-tight sm:text-4xl">Projects</h1>
      <section id="capitech" aria-labelledby="capitech-title" className="mt-10 scroll-mt-24 border-y border-border py-8 sm:mt-14">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 id="capitech-title" className="font-serif text-3xl tracking-tight"><span className="portfolio-highlight">{featuredProject.name}</span></h2>
          <span className="text-sm text-muted-foreground">{featuredProject.status}</span>
        </div>
        <p className="mt-2 text-sm text-muted-foreground">I’m building capiTech with my friend {featuredProject.collaborator}.</p>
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
        <div className="mt-8 max-w-2xl border-t border-border pt-6">
          <h3 className="font-serif text-2xl">Planned workflow for a branch printer issue</h3>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            capiTech is still in development. We’re designing this workflow around what a branch colleague can see and check at the printer.
          </p>
          <ol className="mt-4 list-decimal space-y-2 pl-5 leading-relaxed text-muted-foreground">
            <li>Ask the branch colleague which printer is affected and what message appears on its display.</li>
            <li>Retrieve the approved procedure for that symptom and guide the colleague through the checks they can do at the printer.</li>
            <li>If those checks don’t resolve it, capture the printer details, the error message, and the checks already tried for the support ticket.</li>
          </ol>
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

      <section id="aws-lab" aria-labelledby="aws-lab-title" className="mt-12 max-w-3xl scroll-mt-24 border-b border-border pb-8 sm:mt-16">
        <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
          <h2 id="aws-lab-title" className="font-serif text-2xl"><span className="portfolio-highlight">Two-zone AWS lab</span></h2>
          <span className="text-sm text-muted-foreground">Completed learning project</span>
        </div>
        <p className="mt-3 max-w-2xl leading-relaxed text-muted-foreground">
          I built a VPC across two Availability Zones in one AWS Region. A load balancer sent traffic to two EC2 instances, one in each zone.
        </p>

        <figure className="mt-6">
          <figcaption className="mb-3 text-sm font-semibold">Request flow</figcaption>
          <div className="rounded-lg border border-border bg-muted/30 p-4 text-center text-sm sm:p-5">
            <p className="font-medium">Incoming requests</p>
            <p aria-hidden="true" className="my-2 text-muted-foreground">↓</p>
            <p className="mx-auto w-fit rounded-md border border-border bg-card px-4 py-2 font-medium">
              Elastic Load Balancer
            </p>
            <div aria-hidden="true" className="mt-2 grid grid-cols-2 gap-3 text-muted-foreground">
              <span>↙</span>
              <span>↘</span>
            </div>
            <ul className="mt-2 grid grid-cols-2 gap-3">
              <li className="rounded-md border border-border bg-card px-2 py-3">
                <span className="block text-muted-foreground">Availability Zone 1</span>
                <span className="mt-1 block font-medium">EC2 instance</span>
              </li>
              <li className="rounded-md border border-border bg-card px-2 py-3">
                <span className="block text-muted-foreground">Availability Zone 2</span>
                <span className="mt-1 block font-medium">EC2 instance</span>
              </li>
            </ul>
          </div>
        </figure>

        <section aria-labelledby="aws-lab-verification" className="mt-6 max-w-2xl">
          <h3 id="aws-lab-verification" className="font-serif text-xl">Lab verification</h3>
          <dl className="mt-3 divide-y divide-border border-y border-border text-sm">
            <div className="grid gap-1 py-3 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-4">
              <dt className="font-medium">Observed</dt>
              <dd className="leading-relaxed text-muted-foreground">
                The load balancer sent requests to both EC2 instances, one in each Availability Zone.
              </dd>
            </div>
            <div className="grid gap-1 py-3 sm:grid-cols-[8rem_minmax(0,1fr)] sm:gap-4">
              <dt className="font-medium">Next check</dt>
              <dd className="leading-relaxed text-muted-foreground">
                Take one target out of service while sending requests through the load balancer. Record when it stops receiving traffic and check whether requests to the remaining target keep succeeding.
              </dd>
            </div>
          </dl>
        </section>
        <Link href="/posts/aws" className="link-underline mt-4 inline-block text-sm font-medium">
          Read Cloud, Certified <span aria-hidden="true">→</span>
        </Link>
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
