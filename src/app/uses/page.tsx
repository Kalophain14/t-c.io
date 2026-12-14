import { formatDate } from '@/lib/formatDate'

export const metadata = { title: 'Uses' }

const lastUpdated = '2026-12-14'

const tools = [
  {
    section: 'Editor',
    items: [
      { name: 'VS Code', reason: 'My main editor for writing and debugging code.', url: 'https://code.visualstudio.com/' },
      { name: 'JetBrains Mono', reason: 'Readable and clear at small sizes.', url: 'https://www.jetbrains.com/lp/mono/' },
    ],
  },
  {
    section: 'Terminal',
    items: [
      { name: 'Ghostty', reason: 'A fast, minimal terminal that feels native on macOS.', url: 'https://ghostty.org/' },
      { name: 'zsh', reason: 'My everyday shell for running commands and writing scripts.', url: 'https://www.zsh.org/' },
      { name: 'Oh My Zsh', reason: 'Sensible defaults and plugins for zsh.', url: 'https://ohmyz.sh/' },
    ],
  },
  {
    section: 'Cloud & Dev',
    items: [
      { name: 'AWS', reason: 'The cloud platform I’m certified in and build on.', url: 'https://aws.amazon.com/' },
      { name: 'Multipass Ubuntu VM', reason: 'A Linux sandbox for practising cloud and DevOps workflows.', url: 'https://canonical.com/multipass' },
    ],
  },
  {
    section: 'AI tools',
    items: [
      { name: 'OpenAI Codex', reason: 'I use it to make changes in my codebase and check the result.', url: 'https://openai.com/codex/' },
      { name: 'Claude', reason: 'I use it to work through ideas and learn new concepts.', url: 'https://claude.ai/' },
    ],
  },
  {
    section: 'Learning',
    groups: [
      {
        title: 'Completed',
        items: [
          {
            name: 'AWS Cloud Practitioner and AI Practitioner',
            reason: 'Read how I passed both exams and verify my badges.',
            url: '/posts/aws',
          },
          {
            name: 'Stéphane Maarek’s AWS courses and practice exams',
            reason: 'The study resources I used for both exams.',
            url: 'https://www.udemy.com/user/stephane-maarek/',
          },
        ],
      },
      {
        title: 'Study resources',
        items: [
          {
            name: 'AWS Solutions Architect – Associate',
            reason: 'I’m learning to design secure, resilient AWS architectures.',
            url: 'https://aws.amazon.com/certification/certified-solutions-architect-associate/',
          },
          {
            name: 'CompTIA Network+ with Professor Messer',
            reason: 'I use his lessons to study networking fundamentals and troubleshooting.',
            url: 'https://www.professormesser.com/network-plus/n10-009/n10-009-video/n10-009-training-course/',
          },
          {
            name: 'Cisco CCNA',
            reason: 'I’m studying routing, switching, and network configuration.',
            url: 'https://www.cisco.com/site/us/en/learn/training-certifications/certifications/enterprise/ccna/index.html',
          },
        ],
      },
    ],
    roadmap: [
      { period: 'Dec 2026 – Feb 2027', focus: 'CompTIA A+ preparation and both exams' },
      { period: 'Feb – Mar 2027', focus: 'Job applications and CompTIA Network+ studies' },
      { period: 'Mar – Jun 2027', focus: 'Cisco CCNA preparation and exam' },
      { period: 'Jul – Sep 2027', focus: 'AWS Solutions Architect – Associate preparation and exam' },
      { period: 'Oct – Dec 2027', focus: 'Cloud engineering projects and automation' },
      { period: '2028', focus: 'Target Cloud Engineer positions' },
    ],
  },
  {
    section: 'Hardware',
    items: [
      { name: 'MacBook Pro M1', reason: 'My daily driver for work and side projects.', url: 'https://support.apple.com/en-us/111893' },
      { name: 'Keychron K8 Pro', reason: 'The keyboard I like typing on.', url: 'https://www.keychron.com/products/keychron-k8-pro-qmk-via-wireless-mechanical-keyboard' },
      {
        name: 'Alienware AW3426DWM',
        reason: 'The 34-inch ultrawide gives me space to keep code, the terminal, and docs side by side.',
        url: 'https://www.dell.com/support/home/en-us/product-support/product/aw3426dwm-monitor/overview',
      },
    ],
  },
]

export default function UsesPage() {
  return (
    <div className="mx-auto max-w-[1000px] px-4 py-16 md:py-24">
      <h1 className="font-serif text-3xl tracking-tight text-foreground sm:text-4xl">Uses</h1>
      <p className="mt-3 text-muted-foreground">Tools I use to build and learn. Updated as things change.</p>

      <div className="mt-8 divide-y divide-border border-y border-border">
        {tools.map(({ section, groups, items, roadmap }) => (
          <section key={section} className="grid gap-4 py-6 min-[900px]:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] min-[900px]:gap-10">
            <h2 className="flex items-baseline gap-2 font-serif text-2xl text-foreground">
              <span aria-hidden="true" className="size-1.5 shrink-0 self-center rounded-full bg-[#E8562A]" />
              {section}
            </h2>
            <div className="min-w-0 space-y-6">
              {(groups ?? [{ title: '', items }]).map(({ title, items }) => (
                <div key={title}>
                  {title && <h3 className="mb-3 text-sm font-semibold text-foreground">{title}</h3>}
                  <ul className="space-y-4">
                    {items?.map(({ name, reason, url }) => {
                      const external = !url.startsWith('/')
                      return (
                        <li key={name}>
                          <a
                            href={url}
                            target={external ? '_blank' : undefined}
                            rel={external ? 'noopener' : undefined}
                            className="rounded-sm font-medium text-foreground decoration-[#E8562A] underline-offset-4 hover:underline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E8562A]"
                          >
                            {name}
                          </a>
                          <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{reason}</p>
                        </li>
                      )
                    })}
                  </ul>
                </div>
              ))}
              {roadmap && (
                <div className="border-t border-border pt-5">
                  <h3 className="font-serif text-xl text-foreground">Study and career roadmap</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Target periods for study, exams, and projects.</p>
                  <dl className="mt-4 divide-y divide-border border-y border-border">
                    {roadmap.map(({ period, focus }) => (
                      <div key={period} className="grid gap-1 py-3 text-sm sm:grid-cols-[minmax(0,2fr)_minmax(0,3fr)] sm:gap-4">
                        <dt className="font-medium text-foreground">{period}</dt>
                        <dd className="text-muted-foreground">{focus}</dd>
                      </div>
                    ))}
                  </dl>
                </div>
              )}
            </div>
          </section>
        ))}
      </div>

      <p className="mt-6 text-sm text-muted-foreground">
        Last updated: <time dateTime={lastUpdated}>{formatDate(lastUpdated)}</time>
      </p>
    </div>
  )
}
