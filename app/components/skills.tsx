import { pop, popStyle } from './pop'

const skills = {
  'Programming languages': ['C#', 'TypeScript', 'JavaScript', 'Java', 'Python', 'C', 'C++', 'XML', 'JSON', 'Ajax'],
  Frontend: ['HTML', 'CSS', 'React', 'Next.js'],
  Backend: ['.NET Core', 'REST APIs', 'MongoDB', 'SQL', 'Kafka'],
  'Testing & quality': ['Jest', 'Cypress', 'NUnit', 'Unit testing', 'E2E testing'],
  'DevOps & tools': ['Docker', 'Kubernetes', 'Git', 'Azure DevOps', 'Grafana', 'Postman', 'Swagger'],
  'Software & apps': ['Visual Studio', 'VS Code', 'Jira', 'Confluence', 'MS Excel'],
}

export default function Skills() {
  return (
    <div className="columns-1 gap-6 md:columns-2 lg:columns-3 [&>*]:mb-6">
      {Object.entries(skills).map(([category, items], index) => (
        <div key={category} className="pop-card break-inside-avoid p-6">
          <div className="mb-5 flex items-center gap-3">
            <span
              aria-hidden
              className="h-4 w-4 shrink-0 rounded-[5px] border-2 border-[var(--outline)]"
              style={{ background: pop(index) }}
            />
            <h3 className="font-display text-xl font-bold tracking-tight text-[var(--ink-strong)]">{category}</h3>
          </div>
          <div className="flex flex-wrap gap-2">
            {items.map((skill) => (
              <span key={skill} className="chip transition-transform duration-200 hover:-rotate-3 hover:scale-105" style={popStyle(index)}>
                {skill}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
