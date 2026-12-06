import type { CSSProperties } from 'react'

import { PageHeader } from '../components/page-header'
import { popStyle } from '../components/pop'
import Projects from '../components/projects'
import Skills from '../components/skills'
import { pageMetadata } from 'app/lib/page-metadata'

export const metadata = pageMetadata({
  title: 'About',
  description: 'Full-stack developer specializing in React, .NET, and distributed systems.',
  path: '/about',
})

const experience = [
  {
    role: 'Software Developer II',
    company: 'Dayforce',
    dates: 'Nov 2024 – Present',
    points: [
      'Optimized MongoDB queries, cutting daily compute time from 3 days to minutes and saving $15,000 a month',
      'Mentored interns in company best practices and development methodologies',
    ],
  },
  {
    role: 'Software Developer',
    company: 'Dayforce',
    dates: 'Jan 2024 – Nov 2024',
    points: [
      'Led development of the draft application feature with 90%+ test coverage',
      'Improved backend logging and monitoring, saving 20 hours per sprint in bug triage',
      'Built full-stack features using Next.js, C# .NET, Kafka, and MongoDB',
    ],
  },
]

const workingStyle = [
  'Maintainable systems with outcomes you can measure.',
  'Comfortable across UI, APIs, infrastructure, and data.',
  'Clear UX and straightforward implementation, every time.',
]

function SectionTitle({ label, title }: Readonly<{ label: string; title: string }>) {
  return (
    <div className="mb-8">
      <p className="label mb-3">{label}</p>
      <h2 className="display-xl text-4xl text-[var(--ink-strong)] md:text-5xl">{title}</h2>
    </div>
  )
}

export default function Page() {
  return (
    <div className="space-y-20 md:space-y-28">
      <PageHeader
        label="about"
        title={
          <>
            Michelangelo <span className="marker" style={{ '--marker': 'var(--pop-bubblegum)' } as CSSProperties}>Granato</span>
          </>
        }
        pop="var(--pop-bubblegum)"
        sticker="SWE II @ Dayforce"
      >
        Full-stack developer specializing in React, .NET, and distributed systems. I like problems where the fix is
        measured in hours saved, not lines written.
      </PageHeader>

      <section className="grid gap-6 lg:grid-cols-[1.3fr_1fr]">
        <div className="pop-card p-7 md:p-9">
          <p className="label mb-4">the short version</p>
          <h2 className="display-xl mb-5 text-3xl text-[var(--ink-strong)] md:text-4xl">Product-minded engineering.</h2>
          <p className="max-w-[60ch] leading-7 text-[var(--ink)]">
            I&apos;m a software developer with a focus on full-stack work and distributed systems. At Dayforce I build
            scalable microservices and tune database performance. I mentor, lead technical initiatives, and care a lot
            about shipping software that holds up.
          </p>
        </div>
        <div className="pop-card p-7 md:p-9" data-pop style={popStyle(1)}>
          <p className="label mb-5 !text-[var(--on-pop)] opacity-70">working style</p>
          <ul className="space-y-4">
            {workingStyle.map((item, index) => (
              <li key={item} className="flex gap-3 text-[15px] font-semibold leading-6">
                <span className="display-xl mt-0.5 text-xl">{index + 1}.</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section>
        <SectionTitle label="experience" title="Recent work" />
        <ol className="relative space-y-6 border-l-2 border-dashed border-[var(--outline)] pl-6 md:pl-10">
          {experience.map((job, index) => (
            <li key={job.dates} className="relative">
              <span
                aria-hidden
                className="absolute -left-[37px] top-7 h-5 w-5 rounded-full border-2 border-[var(--outline)] md:-left-[53px]"
                style={{ background: index === 0 ? 'var(--pop-mint)' : 'var(--pop-sky)' }}
              />
              <div className="pop-card p-6 md:p-8">
                <div className="mb-4 flex flex-wrap items-baseline justify-between gap-3">
                  <h3 className="display-xl text-2xl text-[var(--ink-strong)] md:text-3xl">{job.role}</h3>
                  <span className="chip" style={{ '--pop': index === 0 ? 'var(--pop-mint)' : 'var(--pop-sky)' } as CSSProperties}>
                    {job.company} · {job.dates}
                  </span>
                </div>
                <ul className="space-y-2.5 text-[var(--ink)]">
                  {job.points.map((point) => (
                    <li key={point} className="flex gap-3 leading-7">
                      <span aria-hidden className="text-[var(--accent-red)]">✦</span>
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <SectionTitle label="projects" title="Featured projects" />
        <Projects />
      </section>

      <section>
        <SectionTitle label="skills" title="Tools and systems" />
        <Skills />
      </section>
    </div>
  )
}
