import Link from 'next/link'
import { RotatingGreeting } from '@/components/RotatingGreetings'
import { featuredProject } from '@/lib/projects'

export default function HomePage() {
  return (
    <div className="px-5 py-16 sm:px-8 md:py-24">
      <section className="portfolio-hero pb-16 md:pb-24">
        <div className="portfolio-glow" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>
        <h1 className="max-w-3xl font-serif text-4xl leading-tight tracking-tight sm:text-5xl">
          <RotatingGreeting />,<br />
          I&apos;m <span className="portfolio-highlight">Temoso Chueu</span>.
        </h1>
        <p className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg">
          I&apos;m a Tech Support Specialist at Capitec Bank. I build software and write about what I learn along the way.
        </p>
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 font-medium">
          <Link href="/projects" className="rounded-md bg-primary px-5 py-3 text-primary-foreground transition-opacity hover:opacity-85">
            View my work <span aria-hidden="true">→</span>
          </Link>
          <Link href="/contact" className="py-3 underline decoration-border underline-offset-4 hover:decoration-current">
            Get in touch
          </Link>
        </div>
      </section>

      <section aria-labelledby="featured-work" className="grid gap-5 border-y border-border py-8 sm:grid-cols-[1fr_2fr] sm:gap-10">
        <h2 id="featured-work" className="font-serif text-2xl">Selected work</h2>
        <ul className="divide-y divide-border">
          <li className="pb-6">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3 className="font-serif text-2xl tracking-tight"><span className="portfolio-highlight">Two-zone AWS lab</span></h3>
              <span className="text-sm text-muted-foreground">Completed learning project</span>
            </div>
            <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">
              I built a VPC across two Availability Zones and observed a load balancer route requests to both EC2 instances.
            </p>
            <Link href="/projects#aws-lab" className="link-underline mt-4 inline-block text-sm font-medium">
              Explore the AWS lab <span aria-hidden="true">→</span>
            </Link>
          </li>
          <li className="pt-6">
            <div className="flex flex-wrap items-baseline gap-x-4 gap-y-1">
              <h3 className="font-serif text-2xl tracking-tight"><span className="portfolio-highlight">{featuredProject.name}</span></h3>
              <span className="text-sm text-muted-foreground">{featuredProject.status}</span>
            </div>
            <p className="mt-3 max-w-lg leading-relaxed text-muted-foreground">
              {featuredProject.description} I’m building it with my friend {featuredProject.collaborator}.
            </p>
            <Link href="/projects#capitech" className="link-underline mt-4 inline-block text-sm font-medium">
              About {featuredProject.name} <span aria-hidden="true">→</span>
            </Link>
          </li>
        </ul>
      </section>
    </div>
  )
}
