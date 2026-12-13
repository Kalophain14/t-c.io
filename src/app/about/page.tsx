// app/about/page.tsx
import Image from 'next/image'

export const metadata = { title: 'About' }

const experiences = [
  {
    company: 'Noone Pty Ltd',
    role: 'Owner & Junior Developer',
    period: '2021 — Present',
  },
  {
    company: 'Capitec Bank',
    role: 'Tech Support Specialist',
    period: '2023 — Present',
  },
]

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-16 md:py-24">
      <h1 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">About</h1>

      {/* Photo section */}
      <div className="mt-8 flex justify-center md:justify-start">
        <div className="relative h-40 w-40 overflow-hidden rounded-full border border-border md:h-48 md:w-48">
          <Image
            src="/images/profile.jpg"
            alt="Portrait of Temoso"
            fill
            sizes="(min-width: 768px) 192px, 160px"
            className="object-cover rotate-[-17deg] scale-125"
            priority
          />
        </div>
      </div>

      <div className="mt-8 space-y-5 text-muted-foreground">
        <p className="text-xl leading-relaxed text-foreground">
          I’m Temoso Chueu, a Tech Support Specialist at Capitec Bank with a background in banking, insurance, and administration. I also own Noone Pty Ltd.
        </p>
        <h2 className="pt-5 font-serif text-2xl text-foreground">Listening first</h2>
        <p className="leading-relaxed">
          Working with clients taught me to listen closely and pay attention to the problems they ran into day to day. I bring that habit to software development. I want to understand how people work before I build something they’ll have to use.
        </p>
        <h2 className="pt-5 font-serif text-2xl text-foreground">Outside work</h2>
        <p className="leading-relaxed">
          I make music, play it, and love getting lost in a live set. I like the process of starting with a few sounds and shaping them into something of my own.
        </p>

        <h2 className="pt-5 font-serif text-2xl text-foreground">Experience</h2>
        <div className="space-y-4">
          {experiences.map((exp) => (
            <div
              key={exp.company}
              className="rounded-lg border border-border bg-card p-4"
            >
              <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
                <h3 className="font-medium text-card-foreground">{exp.company}</h3>
                <span className="text-sm text-muted-foreground">{exp.period}</span>
              </div>
              <p className="mt-1 text-sm text-muted-foreground">{exp.role}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
