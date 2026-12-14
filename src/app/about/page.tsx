import Image from 'next/image'
import Link from 'next/link'
import { featuredProject } from '@/lib/projects'

export const metadata = { title: 'About' }

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:py-24">
      <header className="grid gap-6 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-center sm:gap-10">
        <div>
          <h1 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">About</h1>
          <p className="mt-4 text-xl leading-relaxed text-foreground">
            I’m Temoso Chueu, a Tech Support Specialist at Capitec Bank.
          </p>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            This site is where I share what I build and what I learn along the way.
          </p>
        </div>

        <div className="relative size-32 overflow-hidden rounded-2xl border border-border sm:size-44">
          <Image
            src="/images/profile.jpg"
            alt="Portrait of Temoso"
            fill
            sizes="(min-width: 640px) 176px, 128px"
            className="object-cover object-center"
            priority
          />
        </div>
      </header>

      <section aria-labelledby="about-experience" className="mt-10 border-t border-border pt-6">
        <h2 id="about-experience" className="font-serif text-2xl text-foreground">Experience</h2>
        <p className="mt-3 leading-relaxed text-muted-foreground">
          I spent six years in financial services helping clients with insurance, credit and banking, then moved into IT support, where I fix hardware and software problems and train my colleagues. I enjoyed it enough to make tech my career.
        </p>
      </section>

      <div className="mt-8 grid gap-6 border-t border-border pt-6 sm:grid-cols-2 sm:gap-10">
        <section aria-labelledby="about-aws">
          <h2 id="about-aws" className="font-serif text-2xl text-foreground">AWS certifications</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            I’m AWS Certified (Cloud Practitioner and AI Practitioner) and now studying for the Solutions Architect Associate.
          </p>
        </section>
        <section aria-labelledby="about-capitech">
          <h2 id="about-capitech" className="font-serif text-2xl text-foreground">Building capiTech</h2>
          <p className="mt-3 leading-relaxed text-muted-foreground">
            My friend {featuredProject.collaborator} and I are building capiTech, an AI assistant that helps branch staff troubleshoot hardware before they escalate a ticket.
          </p>
        </section>
      </div>

      <div className="mt-8 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-border pt-6">
        <p className="leading-relaxed text-foreground">
          I’m open to opportunities across technology, including software development, cloud, and IT support.
        </p>
        <Link href="/contact" className="link-underline inline-block font-medium">
          Get in touch <span aria-hidden="true">→</span>
        </Link>
      </div>
    </div>
  )
}
