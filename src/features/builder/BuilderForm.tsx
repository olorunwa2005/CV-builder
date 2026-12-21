import { useState } from 'react'
import { useFieldArray, type UseFormReturn } from 'react-hook-form'
import { Plus, Trash2, ChevronDown, ChevronUp, GripVertical, User, Briefcase, GraduationCap, Wrench, FolderPlus } from 'lucide-react'
import type { CVData } from '../../types/cv'
import { emptyCertification, emptyEducation, emptyExperience, emptyLanguage, emptyProject } from '../../types/cv'

interface Props {
  form: UseFormReturn<CVData>
}

function SectionHeader({
  icon,
  title,
  subtitle,
  open,
  onToggle,
}: {
  icon: React.ReactNode
  title: string
  subtitle: string
  open: boolean
  onToggle: () => void
}) {
  return (
    <button
      type="button"
      onClick={onToggle}
      className="flex w-full items-center justify-between gap-4 text-left"
    >
      <div className="flex items-center gap-3">
        <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-accent/10 text-accent">{icon}</div>
        <div>
          <h3 className="text-base font-semibold text-ink">{title}</h3>
          <p className="text-xs text-gray-500">{subtitle}</p>
        </div>
      </div>
      <div className="text-gray-400">{open ? <ChevronUp className="h-5 w-5" /> : <ChevronDown className="h-5 w-5" />}</div>
    </button>
  )
}

function FieldError({ message }: { message?: string }) {
  if (!message) return null
  return <p className="mt-1 text-xs text-red-600">{message}</p>
}

export function BuilderForm({ form }: Props) {
  const { register, control, watch, setValue, formState: { errors } } = form
  const [open, setOpen] = useState<Record<string, boolean>>({
    personal: true,
    summary: true,
    experience: true,
    education: true,
    skills: true,
    extras: false,
    design: true,
  })

  const exp = useFieldArray({ control, name: 'experience' })
  const edu = useFieldArray({ control, name: 'education' })
  const projects = useFieldArray({ control, name: 'projects' })
  const certs = useFieldArray({ control, name: 'certifications' })
  const langs = useFieldArray({ control, name: 'languages' })

  const toggle = (key: string) => setOpen((o) => ({ ...o, [key]: !o[key] }))
  const photo = watch('personal.photo')
  const showPhoto = watch('personal.showPhoto')
  const showProjects = watch('showProjects')
  const showCertifications = watch('showCertifications')
  const showLanguages = watch('showLanguages')

  const handlePhoto = (file?: File) => {
    if (!file) return
    if (!file.type.startsWith('image/')) return
    const reader = new FileReader()
    reader.onload = () => {
      setValue('personal.photo', String(reader.result || ''), { shouldDirty: true })
      setValue('personal.showPhoto', true, { shouldDirty: true })
    }
    reader.readAsDataURL(file)
  }

  return (
    <div className="space-y-4">
      {/* Personal */}
      <section className="section-card">
        <SectionHeader icon={<User className="h-5 w-5" />} title="Personal information" subtitle="How employers can contact you" open={!!open.personal} onToggle={() => toggle('personal')} />
        {open.personal && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="sm:col-span-2">
              <label className="label">Full name <span className="text-red-500">*</span></label>
              <input className={`input-field ${errors.personal?.fullName ? 'input-error' : ''}`} placeholder="e.g. Alex Morgan" {...register('personal.fullName')} />
              <FieldError message={errors.personal?.fullName?.message} />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Professional title <span className="text-red-500">*</span></label>
              <input className={`input-field ${errors.personal?.title ? 'input-error' : ''}`} placeholder="e.g. Senior Product Designer" {...register('personal.title')} />
              <FieldError message={errors.personal?.title?.message} />
            </div>
            <div>
              <label className="label">Email <span className="text-red-500">*</span></label>
              <input type="email" className={`input-field ${errors.personal?.email ? 'input-error' : ''}`} placeholder="you@example.com" {...register('personal.email')} />
              <FieldError message={errors.personal?.email?.message} />
            </div>
            <div>
              <label className="label">Phone <span className="text-red-500">*</span></label>
              <input className={`input-field ${errors.personal?.phone ? 'input-error' : ''}`} placeholder="+1 (555) 000-0000" {...register('personal.phone')} />
              <FieldError message={errors.personal?.phone?.message} />
            </div>
            <div>
              <label className="label">Location</label>
              <input className="input-field" placeholder="City, Country" {...register('personal.location')} />
            </div>
            <div>
              <label className="label">LinkedIn</label>
              <input className={`input-field ${errors.personal?.linkedin ? 'input-error' : ''}`} placeholder="linkedin.com/in/yourname" {...register('personal.linkedin')} />
              <FieldError message={errors.personal?.linkedin?.message} />
            </div>
            <div className="sm:col-span-2">
              <label className="label">Website / Portfolio</label>
              <input className={`input-field ${errors.personal?.website ? 'input-error' : ''}`} placeholder="yourwebsite.com" {...register('personal.website')} />
              <FieldError message={errors.personal?.website?.message} />
            </div>

            <div className="sm:col-span-2 flex flex-wrap items-center gap-4 rounded-lg border border-gray-200 bg-gray-50 p-3">
              <div className="flex items-center gap-3">
                {photo ? (
                  <img src={photo} alt="Profile" className="h-14 w-14 rounded-full object-cover border border-gray-200" />
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-gray-200 text-gray-500 text-xs">Photo</div>
                )}
                <div>
                  <p className="text-sm font-medium text-gray-700">Profile photo (optional)</p>
                  <p className="text-xs text-gray-500">Shown on the CV when enabled.</p>
                </div>
              </div>
              <div className="ml-auto flex flex-wrap items-center gap-3">
                <label className="btn-secondary cursor-pointer px-3 py-2 text-xs">
                  Upload
                  <input type="file" accept="image/*" className="hidden" onChange={(e) => handlePhoto(e.target.files?.[0])} />
                </label>
                {photo && (
                  <button type="button" className="btn-ghost text-xs text-red-600 hover:bg-red-50" onClick={() => { setValue('personal.photo', ''); setValue('personal.showPhoto', false) }}>Remove</button>
                )}
                <label className="flex items-center gap-2 text-sm text-gray-700">
                  <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-accent focus:ring-accent/30" {...register('personal.showPhoto')} disabled={!photo} />
                  Show on CV
                </label>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* Summary */}
      <section className="section-card">
        <SectionHeader icon={<FileTextIcon />} title="Professional summary" subtitle="A short overview of who you are" open={!!open.summary} onToggle={() => toggle('summary')} />
        {open.summary && (
          <div className="mt-5">
            <label className="label">Summary <span className="text-red-500">*</span></label>
            <textarea
              className={`input-field min-h-[120px] resize-y ${errors.summary ? 'input-error' : ''}`}
              placeholder="Briefly describe your experience, strengths, and what you bring to the role (2â€“4 sentences)."
              {...register('summary')}
            />
            <div className="mt-1 flex items-center justify-between">
              <FieldError message={errors.summary?.message} />
              <p className="ml-auto text-xs text-gray-400">{(watch('summary') || '').length} characters</p>
            </div>
          </div>
        )}
      </section>

      {/* Experience */}
      <section className="section-card">
        <SectionHeader icon={<Briefcase className="h-5 w-5" />} title="Work experience" subtitle="Your roles and key achievements" open={!!open.experience} onToggle={() => toggle('experience')} />
        {open.experience && (
          <div className="mt-5 space-y-5">
            {exp.fields.map((field, index) => {
              const current = watch(`experience.${index}.current`)
              return (
                <div key={field.id} className="rounded-lg border border-gray-200 p-4">
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2 text-sm font-medium text-gray-500">
                      <GripVertical className="h-4 w-4 text-gray-300" /> Role {index + 1}
                    </div>
                    {exp.fields.length > 1 && (
                      <button type="button" className="btn-ghost text-red-600 hover:bg-red-50" onClick={() => exp.remove(index)}>
                        <Trash2 className="h-4 w-4" /> Remove
                      </button>
                    )}
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label className="label">Job title <span className="text-red-500">*</span></label>
                      <input className={`input-field ${errors.experience?.[index]?.jobTitle ? 'input-error' : ''}`} placeholder="e.g. Product Manager" {...register(`experience.${index}.jobTitle`)} />
                      <FieldError message={errors.experience?.[index]?.jobTitle?.message} />
                    </div>
                    <div>
                      <label className="label">Company <span className="text-red-500">*</span></label>
                      <input className={`input-field ${errors.experience?.[index]?.company ? 'input-error' : ''}`} placeholder="Company name" {...register(`experience.${index}.company`)} />
                      <FieldError message={errors.experience?.[index]?.company?.message} />
                    </div>
                    <div>
                      <label className="label">Location</label>
                      <input className="input-field" placeholder="City, Country" {...register(`experience.${index}.location`)} />
                    </div>
                    <div className="grid grid-cols-2 gap-3">
                      <div>
                        <label className="label">Start date <span className="text-red-500">*</span></label>
                        <input type="month" className={`input-field ${errors.experience?.[index]?.startDate ? 'input-error' : ''}`} {...register(`experience.${index}.startDate`)} />
                        <FieldError message={errors.experience?.[index]?.startDate?.message} />
                      </div>
                      <div>
                        <label className="label">End date {!current && <span className="text-red-500">*</span>}</label>
                        <input type="month" className="input-field" disabled={current} {...register(`experience.${index}.endDate`)} />
                      </div>
                    </div>
                    <div className="sm:col-span-2 -mt-2">
                      <label className="flex items-center gap-2 text-sm text-gray-700">
                        <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-accent focus:ring-accent/30" {...register(`experience.${index}.current`)} />
                        I currently work here
                      </label>
                    </div>
                    <div className="sm:col-span-2">
                      <label className="label">Key achievements / responsibilities <span className="text-red-500">*</span></label>
                      <textarea
                        className={`input-field min-h-[110px] resize-y ${errors.experience?.[index]?.bullets ? 'input-error' : ''}`}
                        placeholder={"One point per line, e.g.\nLed a team of 5 to deliver...\nImproved conversion by 20%..."}
                        {...register(`experience.${index}.bullets`)}
                      />
                      <p className="mt-1 text-xs text-gray-400">Tip: write one achievement per line. Bullet points are added automatically.</p>
                      <FieldError message={errors.experience?.[index]?.bullets?.message} />
                    </div>
                  </div>
                </div>
              )
            })}
            <button type="button" className="btn-secondary" onClick={() => exp.append(emptyExperience())}>
              <Plus className="h-4 w-4" /> Add experience
            </button>
          </div>
        )}
      </section>

      {/* Education */}
      <section className="section-card">
        <SectionHeader icon={<GraduationCap className="h-5 w-5" />} title="Education" subtitle="Your academic background" open={!!open.education} onToggle={() => toggle('education')} />
        {open.education && (
          <div className="mt-5 space-y-5">
            {edu.fields.map((field, index) => (
              <div key={field.id} className="rounded-lg border border-gray-200 p-4">
                <div className="mb-4 flex items-center justify-between gap-3">
                  <p className="text-sm font-medium text-gray-500">Education {index + 1}</p>
                  {edu.fields.length > 1 && (
                    <button type="button" className="btn-ghost text-red-600 hover:bg-red-50" onClick={() => edu.remove(index)}>
                      <Trash2 className="h-4 w-4" /> Remove
                    </button>
                  )}
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label className="label">Degree / qualification <span className="text-red-500">*</span></label>
                    <input className={`input-field ${errors.education?.[index]?.degree ? 'input-error' : ''}`} placeholder="e.g. B.Sc. Computer Science" {...register(`education.${index}.degree`)} />
                    <FieldError message={errors.education?.[index]?.degree?.message} />
                  </div>
                  <div>
                    <label className="label">Institution <span className="text-red-500">*</span></label>
                    <input className={`input-field ${errors.education?.[index]?.institution ? 'input-error' : ''}`} placeholder="University name" {...register(`education.${index}.institution`)} />
                    <FieldError message={errors.education?.[index]?.institution?.message} />
                  </div>
                  <div>
                    <label className="label">Location</label>
                    <input className="input-field" placeholder="City, Country" {...register(`education.${index}.location`)} />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="label">Start year <span className="text-red-500">*</span></label>
                      <input className={`input-field ${errors.education?.[index]?.startYear ? 'input-error' : ''}`} placeholder="2018" {...register(`education.${index}.startYear`)} />
                      <FieldError message={errors.education?.[index]?.startYear?.message} />
                    </div>
                    <div>
                      <label className="label">End year <span className="text-red-500">*</span></label>
                      <input className={`input-field ${errors.education?.[index]?.endYear ? 'input-error' : ''}`} placeholder="2022" {...register(`education.${index}.endYear`)} />
                      <FieldError message={errors.education?.[index]?.endYear?.message} />
                    </div>
                  </div>
                  <div className="sm:col-span-2">
                    <label className="label">Grade / honors (optional)</label>
                    <input className="input-field" placeholder="e.g. First Class, 3.8 GPA" {...register(`education.${index}.grade`)} />
                  </div>
                </div>
              </div>
            ))}
            <button type="button" className="btn-secondary" onClick={() => edu.append(emptyEducation())}>
              <Plus className="h-4 w-4" /> Add education
            </button>
          </div>
        )}
      </section>

      {/* Skills */}
      <section className="section-card">
        <SectionHeader icon={<Wrench className="h-5 w-5" />} title="Skills" subtitle="What youâ€™re good at" open={!!open.skills} onToggle={() => toggle('skills')} />
        {open.skills && (
          <div className="mt-5 space-y-4">
            <div>
              <label className="label">Key skills <span className="text-red-500">*</span></label>
              <textarea className={`input-field min-h-[90px] resize-y ${errors.skills ? 'input-error' : ''}`} placeholder="Comma-separated, e.g. Project Management, Data Analysis, UX Research" {...register('skills')} />
              <p className="mt-1 text-xs text-gray-400">Separate skills with commas.</p>
              <FieldError message={errors.skills?.message} />
            </div>
            <div>
              <label className="label">Tools & technologies (optional)</label>
              <input className="input-field" placeholder="e.g. Figma, Excel, Python, Jira" {...register('tools')} />
            </div>
            <div>
              <label className="label">Soft skills (optional)</label>
              <input className="input-field" placeholder="e.g. Communication, Leadership, Problem Solving" {...register('softSkills')} />
            </div>
          </div>
        )}
      </section>

      {/* Extras */}
      <section className="section-card">
        <SectionHeader icon={<FolderPlus className="h-5 w-5" />} title="Additional sections" subtitle="Projects, certifications, languages (optional)" open={!!open.extras} onToggle={() => toggle('extras')} />
        {open.extras && (
          <div className="mt-5 space-y-6">
            {/* Projects */}
            <div className="rounded-lg border border-gray-200 p-4">
              <label className="flex items-center gap-2 text-sm font-semibold text-ink">
                <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-accent focus:ring-accent/30" {...register('showProjects')} />
                Include projects
              </label>
              {showProjects && (
                <div className="mt-4 space-y-4">
                  {projects.fields.map((field, index) => (
                    <div key={field.id} className="rounded-md border border-gray-100 bg-gray-50 p-3">
                      <div className="mb-3 flex items-center justify-between">
                        <p className="text-xs font-medium text-gray-500">Project {index + 1}</p>
                        <button type="button" className="btn-ghost text-xs text-red-600 hover:bg-red-50" onClick={() => projects.remove(index)}><Trash2 className="h-3.5 w-3.5" /> Remove</button>
                      </div>
                      <div className="grid gap-3 sm:grid-cols-2">
                        <input className="input-field" placeholder="Project name" {...register(`projects.${index}.name`)} />
                        <input className="input-field" placeholder="Link (optional)" {...register(`projects.${index}.link`)} />
                        <input className="input-field sm:col-span-2" placeholder="Technologies (e.g. React, Node.js)" {...register(`projects.${index}.technologies`)} />
                        <textarea className="input-field sm:col-span-2 min-h-[70px]" placeholder="Short description" {...register(`projects.${index}.description`)} />
                      </div>
                    </div>
                  ))}
                  <button type="button" className="btn-ghost text-accent" onClick={() => projects.append(emptyProject())}><Plus className="h-4 w-4" /> Add project</button>
                </div>
              )}
            </div>

            {/* Certifications */}
            <div className="rounded-lg border border-gray-200 p-4">
              <label className="flex items-center gap-2 text-sm font-semibold text-ink">
                <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-accent focus:ring-accent/30" {...register('showCertifications')} />
                Include certifications
              </label>
              {showCertifications && (
                <div className="mt-4 space-y-4">
                  {certs.fields.map((field, index) => (
                    <div key={field.id} className="grid gap-3 rounded-md border border-gray-100 bg-gray-50 p-3 sm:grid-cols-3">
                      <input className="input-field sm:col-span-1" placeholder="Certification name" {...register(`certifications.${index}.name`)} />
                      <input className="input-field" placeholder="Issuer" {...register(`certifications.${index}.issuer`)} />
                      <div className="flex gap-2">
                        <input className="input-field" placeholder="Year" {...register(`certifications.${index}.year`)} />
                        <button type="button" className="btn-ghost text-red-600 hover:bg-red-50 px-2" onClick={() => certs.remove(index)} aria-label="Remove certification"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </div>
                  ))}
                  <button type="button" className="btn-ghost text-accent" onClick={() => certs.append(emptyCertification())}><Plus className="h-4 w-4" /> Add certification</button>
                </div>
              )}
            </div>

            {/* Languages */}
            <div className="rounded-lg border border-gray-200 p-4">
              <label className="flex items-center gap-2 text-sm font-semibold text-ink">
                <input type="checkbox" className="h-4 w-4 rounded border-gray-300 text-accent focus:ring-accent/30" {...register('showLanguages')} />
                Include languages
              </label>
              {showLanguages && (
                <div className="mt-4 space-y-3">
                  {langs.fields.map((field, index) => (
                    <div key={field.id} className="grid gap-3 rounded-md border border-gray-100 bg-gray-50 p-3 sm:grid-cols-2">
                      <input className="input-field" placeholder="Language" {...register(`languages.${index}.name`)} />
                      <div className="flex gap-2">
                        <select className="input-field" {...register(`languages.${index}.proficiency`)}>
                          <option>Native</option>
                          <option>Fluent</option>
                          <option>Professional</option>
                          <option>Conversational</option>
                          <option>Basic</option>
                        </select>
                        <button type="button" className="btn-ghost text-red-600 hover:bg-red-50 px-2" onClick={() => langs.remove(index)} aria-label="Remove language"><Trash2 className="h-4 w-4" /></button>
                      </div>
                    </div>
                  ))}
                  <button type="button" className="btn-ghost text-accent" onClick={() => langs.append(emptyLanguage())}><Plus className="h-4 w-4" /> Add language</button>
                </div>
              )}
            </div>
          </div>
        )}
      </section>

      {/* Design & Export */}
      <section className="section-card">
        <SectionHeader icon={<PaletteIcon />} title="Design & export" subtitle="Template and paper size for your PDF" open={!!open.design} onToggle={() => toggle('design')} />
        {open.design && (
          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div>
              <label className="label">Template</label>
              <select className="input-field" {...register('template')}>
                <option value="classic">Classic (serif, traditional)</option>
                <option value="modern">Modern (bold accent header)</option>
              </select>
              <p className="mt-1 text-xs text-gray-400">Both the preview and PDF use the selected template.</p>
            </div>
            <div>
              <label className="label">Paper size</label>
              <select className="input-field" {...register('paperSize')}>
                <option value="A4">A4 (recommended)</option>
                <option value="LETTER">US Letter</option>
              </select>
              <p className="mt-1 text-xs text-gray-400">Choose the size you plan to print on.</p>
            </div>
          </div>
        )}
      </section>
    </div>
  )
}

function FileTextIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z" />
      <path d="M14 2v4a2 2 0 0 0 2 2h4" />
      <path d="M10 9H8" />
      <path d="M16 13H8" />
      <path d="M16 17H8" />
    </svg>
  )
}

function PaletteIcon() {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="h-5 w-5">
      <circle cx="13.5" cy="6.5" r=".5" fill="currentColor" />
      <circle cx="17.5" cy="10.5" r=".5" fill="currentColor" />
      <circle cx="8.5" cy="7.5" r=".5" fill="currentColor" />
      <circle cx="6.5" cy="12.5" r=".5" fill="currentColor" />
      <path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z" />
    </svg>
  )
}

