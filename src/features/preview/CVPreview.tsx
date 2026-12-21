import type { CVData } from '../../types/cv'
import { displayUrl, formatMonthYear, formatYearRange, splitComma, splitLines } from '../../lib/utils'

interface Props {
  data: CVData
}

const PAPER_WIDTH: Record<string, number> = { A4: 794, LETTER: 816 }
const PAPER_MIN_HEIGHT: Record<string, number> = { A4: 1123, LETTER: 1056 }

export function paperCss(data: CVData) {
  return {
    width: PAPER_WIDTH[data.paperSize || 'A4'] || 794,
    minHeight: PAPER_MIN_HEIGHT[data.paperSize || 'A4'] || 1123,
  }
}

function SectionTitle({ children, modern }: { children: React.ReactNode; modern: boolean }) {
  if (modern) {
    return (
      <div className="mb-2">
        <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#1f6f78]">{children}</h2>
        <div className="mt-1 h-[2px] w-10 bg-[#1f6f78]" />
      </div>
    )
  }
  return (
    <div className="mb-2 flex items-center gap-3">
      <h2 className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#334155]">{children}</h2>
      <div className="h-px flex-1 bg-gray-200" />
    </div>
  )
}

export function CVPreview({ data }: Props) {
  const modern = data.template === 'modern'
  const p = data.personal || ({} as CVData['personal'])
  const name = p.fullName?.trim() || 'Your Name'
  const title = p.title?.trim() || 'Professional Title'

  const contacts = [
    p.email?.trim(),
    p.phone?.trim(),
    p.location?.trim(),
    p.linkedin?.trim() ? displayUrl(p.linkedin) : '',
    p.website?.trim() ? displayUrl(p.website) : '',
  ].filter(Boolean)

  const summary = data.summary?.trim()
  const skills = splitComma(data.skills || '')
  const tools = splitComma(data.tools || '')
  const softSkills = splitComma(data.softSkills || '')

  const experiences = (data.experience || []).filter((e) => e.jobTitle || e.company || e.bullets)
  const education = (data.education || []).filter((e) => e.degree || e.institution)
  const projects = (data.projects || []).filter((pr) => pr.name || pr.description)
  const certs = (data.certifications || []).filter((c) => c.name)
  const langs = (data.languages || []).filter((l) => l.name)

  return (
    <div
      className="h-full bg-white text-[11.5px] leading-[1.55] text-[#1f2937]"
      style={{ fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif' }}
    >
      {/* Header */}
      <header
        className={modern ? 'bg-[#123f45] px-10 py-8 text-white' : 'border-b border-gray-300 px-10 pb-5 pt-10'}
      >
        <div className="flex items-start gap-5">
          {p.showPhoto && p.photo && (
            <img
              src={p.photo}
              alt={name}
              className={`h-20 w-20 rounded-full object-cover flex-shrink-0 ${modern ? 'border-2 border-white/40' : 'border border-gray-200'}`}
            />
          )}
          <div className="min-w-0 flex-1">
            <h1
              className={modern
                ? 'font-sans text-[30px] font-bold leading-tight tracking-tight text-white'
                : 'font-serif text-[30px] font-semibold leading-tight tracking-tight text-[#111827]'}
              style={modern ? undefined : { fontFamily: '"Source Serif 4", Georgia, serif' }}
            >
              {name}
            </h1>
            <p className={`mt-1 text-[13px] font-medium uppercase tracking-[0.16em] ${modern ? 'text-[#9ee0e5]' : 'text-[#1f6f78]'}`}>
              {title}
            </p>
            {contacts.length > 0 && (
              <div className={`mt-3 flex flex-wrap gap-x-3 gap-y-1 text-[10.5px] ${modern ? 'text-white/85' : 'text-[#4b5563]'}`}>
                {contacts.map((c, i) => (
                  <span key={i} className="flex items-center gap-3">
                    {i > 0 && <span className={modern ? 'text-white/40' : 'text-gray-300'}>•</span>}
                    <span>{c}</span>
                  </span>
                ))}
              </div>
            )}
          </div>
        </div>
      </header>

      <div className="space-y-5 px-10 py-6">
        {/* Summary */}
        {summary && (
          <section>
            <SectionTitle modern={modern}>Professional Summary</SectionTitle>
            <p className="text-[11.5px] text-[#374151]">{summary}</p>
          </section>
        )}

        {/* Experience */}
        {experiences.length > 0 && (
          <section>
            <SectionTitle modern={modern}>Experience</SectionTitle>
            <div className="space-y-3.5">
              {experiences.map((exp) => {
                const bullets = splitLines(exp.bullets)
                const date = `${formatMonthYear(exp.startDate)}${exp.startDate || exp.endDate || exp.current ? ' – ' : ''}${exp.current ? 'Present' : formatMonthYear(exp.endDate)}`
                return (
                  <div key={exp.id}>
                    <div className="flex items-baseline justify-between gap-4">
                      <div>
                        <p className="text-[12.5px] font-semibold text-[#111827]">{exp.jobTitle || 'Job Title'}</p>
                        <p className="text-[11px] text-[#4b5563]">
                          {[exp.company, exp.location].filter(Boolean).join(' · ') || 'Company'}
                        </p>
                      </div>
                      <p className="flex-shrink-0 text-[10.5px] text-[#6b7280]">{date}</p>
                    </div>
                    {bullets.length > 0 && (
                      <ul className={`mt-1.5 list-disc space-y-1 pl-4 text-[#374151] ${modern ? 'marker:text-[#123f45]' : 'marker:text-[#1f6f78]'}`}>
                        {bullets.map((b, i) => (
                          <li key={i}>{b}</li>
                        ))}
                      </ul>
                    )}
                  </div>
                )
              })}
            </div>
          </section>
        )}

        {/* Education */}
        {education.length > 0 && (
          <section>
            <SectionTitle modern={modern}>Education</SectionTitle>
            <div className="space-y-2.5">
              {education.map((ed) => (
                <div key={ed.id} className="flex items-baseline justify-between gap-4">
                  <div>
                    <p className="text-[12px] font-semibold text-[#111827]">{ed.degree || 'Degree'}</p>
                    <p className="text-[11px] text-[#4b5563]">
                      {[ed.institution, ed.location].filter(Boolean).join(' · ')}
                      {ed.grade ? <span className="text-[#6b7280]"> · {ed.grade}</span> : null}
                    </p>
                  </div>
                  <p className="flex-shrink-0 text-[10.5px] text-[#6b7280]">{formatYearRange(ed.startYear, ed.endYear)}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Skills */}
        {(skills.length > 0 || tools.length > 0 || softSkills.length > 0) && (
          <section>
            <SectionTitle modern={modern}>Skills</SectionTitle>
            <div className="space-y-1.5">
              {skills.length > 0 && (
                <p><span className="font-semibold text-[#374151]">Core skills: </span><span className="text-[#4b5563]">{skills.join(' · ')}</span></p>
              )}
              {tools.length > 0 && (
                <p><span className="font-semibold text-[#374151]">Tools: </span><span className="text-[#4b5563]">{tools.join(' · ')}</span></p>
              )}
              {softSkills.length > 0 && (
                <p><span className="font-semibold text-[#374151]">Soft skills: </span><span className="text-[#4b5563]">{softSkills.join(' · ')}</span></p>
              )}
            </div>
          </section>
        )}

        {/* Projects */}
        {data.showProjects && projects.length > 0 && (
          <section>
            <SectionTitle modern={modern}>Projects</SectionTitle>
            <div className="space-y-2.5">
              {projects.map((pr) => (
                <div key={pr.id}>
                  <div className="flex items-baseline justify-between gap-4">
                    <p className="text-[12px] font-semibold text-[#111827]">
                      {pr.name || 'Project'}
                      {pr.link && <span className="ml-2 font-normal text-[10.5px] text-[#1f6f78]">{displayUrl(pr.link)}</span>}
                    </p>
                    {pr.technologies && <p className="flex-shrink-0 text-[10px] text-[#6b7280]">{pr.technologies}</p>}
                  </div>
                  {pr.description && <p className="mt-0.5 text-[#4b5563]">{pr.description}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Certifications */}
        {data.showCertifications && certs.length > 0 && (
          <section>
            <SectionTitle modern={modern}>Certifications</SectionTitle>
            <div className="space-y-1.5">
              {certs.map((c) => (
                <div key={c.id} className="flex items-baseline justify-between gap-4">
                  <p className="text-[#374151]">
                    <span className="font-medium text-[#111827]">{c.name}</span>
                    {c.issuer && <span className="text-[#6b7280]"> · {c.issuer}</span>}
                  </p>
                  {c.year && <p className="flex-shrink-0 text-[10.5px] text-[#6b7280]">{c.year}</p>}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Languages */}
        {data.showLanguages && langs.length > 0 && (
          <section>
            <SectionTitle modern={modern}>Languages</SectionTitle>
            <p className="text-[#4b5563]">
              {langs.map((l, i) => (
                <span key={l.id}>
                  {i > 0 && <span className="mx-2 text-gray-300">•</span>}
                  <span className="font-medium text-[#374151]">{l.name}</span>
                  {l.proficiency && <span className="text-[#6b7280]"> ({l.proficiency})</span>}
                </span>
              ))}
            </p>
          </section>
        )}

        {/* Empty state hint */}
        {!summary && experiences.length === 0 && education.length === 0 && skills.length === 0 && (
          <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center text-sm text-gray-400">
            Your CV preview will appear here as you fill in the form.
          </div>
        )}
      </div>
    </div>
  )
}
