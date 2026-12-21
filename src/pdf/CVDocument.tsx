import { Document, Page, Text, View, StyleSheet, Image, Link } from '@react-pdf/renderer'
import type { CVData } from '../types/cv'
import { displayUrl, formatMonthYear, formatYearRange, normalizeUrl, splitComma, splitLines } from '../lib/utils'

const accent = '#1f6f78'
const ink = '#1f2937'
const muted = '#4b5563'
const light = '#6b7280'

const makeStyles = (modern: boolean) => StyleSheet.create({
  page: modern
    ? {
        paddingTop: 0,
        paddingBottom: 36,
        paddingHorizontal: 0,
        fontFamily: 'Helvetica',
        fontSize: 10,
        lineHeight: 1.45,
        color: ink,
        backgroundColor: '#ffffff',
      }
    : {
        paddingTop: 36,
        paddingBottom: 36,
        paddingHorizontal: 40,
        fontFamily: 'Helvetica',
        fontSize: 10,
        lineHeight: 1.45,
        color: ink,
        backgroundColor: '#ffffff',
      },
  body: modern ? { paddingHorizontal: 40, paddingTop: 20 } : {},
  header: modern
    ? {
        flexDirection: 'row',
        backgroundColor: '#123f45',
        paddingTop: 28,
        paddingBottom: 24,
        paddingHorizontal: 40,
        marginBottom: 4,
      }
    : {
        flexDirection: 'row',
        borderBottomWidth: 1,
        borderBottomColor: '#d1d5db',
        paddingBottom: 14,
        marginBottom: 14,
      },
  photo: {
    width: 64,
    height: 64,
    borderRadius: 32,
    marginRight: 16,
    objectFit: 'cover',
  },
  headerText: { flex: 1 },
  name: modern
    ? { fontFamily: 'Helvetica-Bold', fontSize: 24, color: '#ffffff', marginBottom: 3 }
    : { fontFamily: 'Times-Roman', fontSize: 24, color: '#111827', marginBottom: 3 },
  title: {
    fontSize: 10.5,
    color: modern ? '#9ee0e5' : accent,
    textTransform: 'uppercase',
    letterSpacing: 1.5,
    marginBottom: 8,
    fontFamily: 'Helvetica-Bold',
  },
  contactRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    color: modern ? '#e2f1f2' : muted,
    fontSize: 9,
  },
  contactItem: { marginRight: 10, marginBottom: 2 },
  contactLink: { marginRight: 10, marginBottom: 2, color: modern ? '#e2f1f2' : muted, textDecoration: 'none' },

  section: { marginBottom: 12 },
  sectionTitleRow: { flexDirection: 'row', alignItems: 'center', marginBottom: 6 },
  sectionTitle: modern
    ? {
        fontSize: 9,
        fontFamily: 'Helvetica-Bold',
        color: accent,
        textTransform: 'uppercase',
        letterSpacing: 1.6,
        marginRight: 8,
      }
    : {
        fontSize: 9,
        fontFamily: 'Helvetica-Bold',
        color: '#334155',
        textTransform: 'uppercase',
        letterSpacing: 1.6,
        marginRight: 8,
      },
  sectionLine: modern
    ? { width: 28, height: 2, backgroundColor: accent, marginTop: 2 }
    : { flexGrow: 1, height: 1, backgroundColor: '#e5e7eb', marginTop: 2 },

  summary: { fontSize: 10, color: '#374151', lineHeight: 1.55 },

  entry: { marginBottom: 8 },
  entryHeader: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  entryLeft: { flex: 1, paddingRight: 10 },
  entryTitle: { fontSize: 10.5, fontFamily: 'Helvetica-Bold', color: '#111827' },
  entrySubtitle: { fontSize: 9.5, color: muted, marginTop: 1 },
  entryDate: { fontSize: 9, color: light, textAlign: 'right', minWidth: 90 },

  bulletList: { marginTop: 4, paddingLeft: 10 },
  bulletRow: { flexDirection: 'row', marginBottom: 2 },
  bulletDot: { width: 10, fontSize: 10, color: modern ? '#123f45' : accent },
  bulletText: { flex: 1, fontSize: 9.5, color: '#374151', lineHeight: 1.45 },

  skillRow: { flexDirection: 'row', marginBottom: 3 },
  skillLabel: { fontFamily: 'Helvetica-Bold', color: '#374151', fontSize: 9.5, width: 70 },
  skillValue: { flex: 1, color: muted, fontSize: 9.5 },

  projectHeader: { flexDirection: 'row', justifyContent: 'space-between', gap: 10 },
  projectName: { fontSize: 10.5, fontFamily: 'Helvetica-Bold', color: '#111827' },
  projectLink: { fontSize: 9, color: accent, textDecoration: 'none', marginLeft: 6, fontFamily: 'Helvetica' },
  projectTech: { fontSize: 9, color: light },
  projectDesc: { fontSize: 9.5, color: muted, marginTop: 2 },

  certRow: { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 3, gap: 10 },
  certName: { fontSize: 9.5, color: '#111827', fontFamily: 'Helvetica-Bold' },
  certIssuer: { fontSize: 9.5, color: light, fontFamily: 'Helvetica' },
  certYear: { fontSize: 9, color: light },

  langRow: { flexDirection: 'row', flexWrap: 'wrap' },
  langItem: { fontSize: 9.5, color: muted, marginRight: 12, marginBottom: 2 },
  langName: { color: '#374151', fontFamily: 'Helvetica-Bold' },
})

function Section({ title, children, styles }: { title: string; children: React.ReactNode; styles: ReturnType<typeof makeStyles> }) {
  return (
    <View style={styles.section}>
      <View style={styles.sectionTitleRow} wrap={false}>
        <Text style={styles.sectionTitle}>{title}</Text>
        <View style={styles.sectionLine} />
      </View>
      {children}
    </View>
  )
}

export function CVDocument({ data }: { data: CVData }) {
  const modern = data.template === 'modern'
  const styles = makeStyles(modern)
  const p = data.personal
  const name = p.fullName?.trim() || 'Your Name'
  const title = p.title?.trim() || 'Professional Title'

  const contacts: { label: string; url?: string }[] = []
  if (p.email?.trim()) contacts.push({ label: p.email.trim(), url: `mailto:${p.email.trim()}` })
  if (p.phone?.trim()) contacts.push({ label: p.phone.trim() })
  if (p.location?.trim()) contacts.push({ label: p.location.trim() })
  if (p.linkedin?.trim()) contacts.push({ label: displayUrl(p.linkedin), url: normalizeUrl(p.linkedin) })
  if (p.website?.trim()) contacts.push({ label: displayUrl(p.website), url: normalizeUrl(p.website) })

  const skills = splitComma(data.skills || '')
  const tools = splitComma(data.tools || '')
  const softSkills = splitComma(data.softSkills || '')
  const experiences = (data.experience || []).filter((e) => e.jobTitle || e.company || e.bullets)
  const education = (data.education || []).filter((e) => e.degree || e.institution)
  const projects = (data.projects || []).filter((pr) => pr.name || pr.description)
  const certs = (data.certifications || []).filter((c) => c.name)
  const langs = (data.languages || []).filter((l) => l.name)

  return (
    <Document title={`${name} - CV`} author={name} subject="Curriculum Vitae" creator="CV Builder">
      <Page size={data.paperSize === 'LETTER' ? 'LETTER' : 'A4'} style={styles.page}>
        {/* Header */}
        <View style={styles.header}>
          {p.showPhoto && p.photo ? <Image src={p.photo} style={styles.photo} /> : null}
          <View style={styles.headerText}>
            <Text style={styles.name}>{name}</Text>
            <Text style={styles.title}>{title}</Text>
            {contacts.length > 0 && (
              <View style={styles.contactRow}>
                {contacts.map((c, i) => (
                  <Text key={i} style={styles.contactItem}>
                    {i > 0 ? '•  ' : ''}
                    {c.url ? (
                      <Link src={c.url} style={styles.contactLink}>{c.label}</Link>
                    ) : (
                      <Text>{c.label}</Text>
                    )}
                  </Text>
                ))}
              </View>
            )}
          </View>
        </View>

        <View style={styles.body}>
        {/* Summary */}
        {data.summary?.trim() ? (
          <Section styles={styles} title="Professional Summary">
            <Text style={styles.summary}>{data.summary.trim()}</Text>
          </Section>
        ) : null}

        {/* Experience */}
        {experiences.length > 0 ? (
          <Section styles={styles} title="Experience">
            {experiences.map((exp) => {
              const bullets = splitLines(exp.bullets)
              const start = formatMonthYear(exp.startDate)
              const end = exp.current ? 'Present' : formatMonthYear(exp.endDate)
              const date = start || end ? `${start}${start && end ? ' – ' : ''}${end}` : ''
              return (
                <View key={exp.id} style={styles.entry} wrap={false} minPresenceAhead={40}>
                  <View style={styles.entryHeader}>
                    <View style={styles.entryLeft}>
                      <Text style={styles.entryTitle}>{exp.jobTitle || 'Job Title'}</Text>
                      <Text style={styles.entrySubtitle}>{[exp.company, exp.location].filter(Boolean).join(' · ')}</Text>
                    </View>
                    {date ? <Text style={styles.entryDate}>{date}</Text> : null}
                  </View>
                  {bullets.length > 0 && (
                    <View style={styles.bulletList}>
                      {bullets.map((b, i) => (
                        <View key={i} style={styles.bulletRow}>
                          <Text style={styles.bulletDot}>•</Text>
                          <Text style={styles.bulletText}>{b}</Text>
                        </View>
                      ))}
                    </View>
                  )}
                </View>
              )
            })}
          </Section>
        ) : null}

        {/* Education */}
        {education.length > 0 ? (
          <Section styles={styles} title="Education">
            {education.map((ed) => (
              <View key={ed.id} style={styles.entry} wrap={false}>
                <View style={styles.entryHeader}>
                  <View style={styles.entryLeft}>
                    <Text style={styles.entryTitle}>{ed.degree || 'Degree'}</Text>
                    <Text style={styles.entrySubtitle}>
                      {[ed.institution, ed.location].filter(Boolean).join(' · ')}
                      {ed.grade ? ` · ${ed.grade}` : ''}
                    </Text>
                  </View>
                  <Text style={styles.entryDate}>{formatYearRange(ed.startYear, ed.endYear)}</Text>
                </View>
              </View>
            ))}
          </Section>
        ) : null}

        {/* Skills */}
        {skills.length > 0 || tools.length > 0 || softSkills.length > 0 ? (
          <Section styles={styles} title="Skills">
            {skills.length > 0 && (
              <View style={styles.skillRow}>
                <Text style={styles.skillLabel}>Core skills:</Text>
                <Text style={styles.skillValue}>{skills.join(' · ')}</Text>
              </View>
            )}
            {tools.length > 0 && (
              <View style={styles.skillRow}>
                <Text style={styles.skillLabel}>Tools:</Text>
                <Text style={styles.skillValue}>{tools.join(' · ')}</Text>
              </View>
            )}
            {softSkills.length > 0 && (
              <View style={styles.skillRow}>
                <Text style={styles.skillLabel}>Soft skills:</Text>
                <Text style={styles.skillValue}>{softSkills.join(' · ')}</Text>
              </View>
            )}
          </Section>
        ) : null}

        {/* Projects */}
        {data.showProjects && projects.length > 0 ? (
          <Section styles={styles} title="Projects">
            {projects.map((pr) => (
              <View key={pr.id} style={styles.entry} wrap={false}>
                <View style={styles.projectHeader}>
                  <Text style={styles.projectName}>
                    {pr.name || 'Project'}
                    {pr.link ? <Link src={normalizeUrl(pr.link)} style={styles.projectLink}> {displayUrl(pr.link)}</Link> : null}
                  </Text>
                  {pr.technologies ? <Text style={styles.projectTech}>{pr.technologies}</Text> : null}
                </View>
                {pr.description ? <Text style={styles.projectDesc}>{pr.description}</Text> : null}
              </View>
            ))}
          </Section>
        ) : null}

        {/* Certifications */}
        {data.showCertifications && certs.length > 0 ? (
          <Section styles={styles} title="Certifications">
            {certs.map((c) => (
              <View key={c.id} style={styles.certRow}>
                <Text style={styles.certName}>
                  {c.name}
                  {c.issuer ? <Text style={styles.certIssuer}> · {c.issuer}</Text> : null}
                </Text>
                {c.year ? <Text style={styles.certYear}>{c.year}</Text> : null}
              </View>
            ))}
          </Section>
        ) : null}

        {/* Languages */}
        {data.showLanguages && langs.length > 0 ? (
          <Section styles={styles} title="Languages">
            <View style={styles.langRow}>
              {langs.map((l, i) => (
                <Text key={l.id} style={styles.langItem}>
                  {i > 0 ? '  •  ' : ''}
                  <Text style={styles.langName}>{l.name}</Text>
                  {l.proficiency ? ` (${l.proficiency})` : ''}
                </Text>
              ))}
            </View>
          </Section>
        ) : null}
        </View>
      </Page>
    </Document>
  )
}
