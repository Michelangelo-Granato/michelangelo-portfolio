import Image from 'next/image'
import type { CSSProperties } from 'react'

import { PageHeader } from '../components/page-header'
import { SmartLink } from '../components/smart-link'
import { pop, popStyle } from '../components/pop'
import { projects, type Project } from '../data/projects'
import { isExternal } from 'app/lib/links'
import { pageMetadata } from 'app/lib/page-metadata'

export const metadata = pageMetadata({
  title: 'Projects',
  description: 'Side projects, built for fun, for friends, or because something annoyed me enough to fix it.',
  path: '/projects',
})

function Snapshot({ project, index }: Readonly<{ project: Project; index: number }>) {
  if (project.snapshotImage) {
    return (
      <Image
        src={project.snapshotImage}
        alt={`Screenshot of ${project.title}`}
        fill
        sizes="(max-width: 1024px) 100vw, 45vw"
        // The first screenshot sits just under the header and is usually the
        // page's LCP element, so fetch it straight away; the rest stay lazy.
        preload={index === 0}
        fetchPriority={index === 0 ? 'high' : undefined}
        className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
      />
    )
  }

  // No screenshot yet: a big typographic placeholder in the project's colour.
  return (
    <div className="flex h-full w-full items-center justify-center p-8" style={{ background: pop(index) }}>
      <span className="display-xl text-center text-5xl text-[var(--on-pop)] md:text-6xl">{project.title}</span>
    </div>
  )
}

export default function Page() {
  return (
    <div className="space-y-20 md:space-y-28">
      <PageHeader
        label="projects"
        title={
          <>
            Some things I&apos;ve <span className="marker" style={{ '--marker': 'var(--pop-sky)' } as CSSProperties}>built</span>
          </>
        }
        pop="var(--pop-sky)"
        sticker={`${projects.length} and counting`}
      >
        Side projects, built for fun, for friends, or because something annoyed me enough to fix it.
      </PageHeader>

      <div className="space-y-20 md:space-y-28">
        {projects.map((project, index) => {
          const siteUrl = project.demoUrl || project.githubUrl
          const flip = index % 2 === 1
          // Only links that leave the site get the new-tab arrow.
          const arrow = isExternal(siteUrl) ? ' ↗' : ''
          const demoArrow = project.demoUrl && isExternal(project.demoUrl) ? ' ↗' : ''

          return (
            <article key={project.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
              <SmartLink
                href={siteUrl}
                aria-label={`Open ${project.title}`}
                className={`pop-card group relative block aspect-[16/10] overflow-hidden ${flip ? 'lg:order-2' : ''}`}
                style={{ '--tilt': flip ? '1deg' : '-1deg' } as CSSProperties}
              >
                <Snapshot project={project} index={index} />
                <span
                  className="sticker absolute bottom-4 left-4"
                  style={{ ...popStyle(index), '--tilt': flip ? '3deg' : '-3deg' } as CSSProperties}
                >
                  {project.demoUrl ? 'live' : 'source'}
                  {arrow}
                </span>
              </SmartLink>

              <div className={flip ? 'lg:order-1' : ''}>
                <p className="label mb-4 flex items-center gap-2">
                  <span className="display-xl text-2xl text-[var(--ink-strong)]">{String(index + 1).padStart(2, '0')}</span>
                  <span aria-hidden className="h-0.5 w-8 bg-[var(--outline)]" />
                  case study
                </p>
                <h2 className="display-xl text-4xl text-[var(--ink-strong)] md:text-5xl">{project.title}</h2>
                <p className="mt-5 max-w-[60ch] leading-7 text-[var(--ink)]">
                  {project.longDescription || project.description}
                </p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.technologies.map((tech) => (
                    <span key={`${project.title}-${tech}`} className="chip">
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="mt-7 flex flex-wrap gap-3">
                  {project.demoUrl && (
                    <SmartLink href={project.demoUrl} className="btn-pop" style={popStyle(index)}>
                      Try it out{demoArrow}
                    </SmartLink>
                  )}
                  <a href={project.githubUrl} target="_blank" rel="noopener noreferrer" className="btn-pop is-plain">
                    Read the code
                  </a>
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
