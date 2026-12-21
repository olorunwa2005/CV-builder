import type { CVData } from '../types/cv'

export const sampleCVData: CVData = {
  personal: {
    fullName: 'Alex Morgan',
    title: 'Senior Product Designer',
    email: 'alex.morgan@example.com',
    phone: '+1 (555) 234-5678',
    location: 'San Francisco, CA',
    linkedin: 'linkedin.com/in/alexmorgan',
    website: 'alexmorgan.design',
    photo: '',
    showPhoto: false,
  },
  summary:
    'Product designer with 7+ years of experience crafting user-centered digital products for SaaS and fintech companies. Skilled at turning complex problems into intuitive, accessible interfaces. Known for close collaboration with engineering and a strong focus on measurable outcomes.',
  experience: [
    {
      id: 's1',
      jobTitle: 'Senior Product Designer',
      company: 'NovaTech Solutions',
      location: 'San Francisco, CA',
      startDate: '2021-03',
      endDate: '',
      current: true,
      bullets:
        'Led end-to-end design for a B2B analytics platform used by 50,000+ monthly users\nRedesigned the onboarding flow, increasing activation rate by 28%\nBuilt and maintained a design system that reduced UI inconsistencies by 40%\nPartnered with product and engineering to deliver features on a bi-weekly release cycle',
    },
    {
      id: 's2',
      jobTitle: 'Product Designer',
      company: 'Brightwave Studio',
      location: 'Austin, TX',
      startDate: '2018-06',
      endDate: '2021-02',
      current: false,
      bullets:
        'Designed responsive web and mobile interfaces for clients in fintech and healthcare\nConducted user research and usability tests to inform product decisions\nCollaborated with developers to ensure high-quality implementation of designs',
    },
  ],
  education: [
    {
      id: 'e1',
      degree: 'B.S. in Human-Computer Interaction',
      institution: 'University of California, Davis',
      location: 'Davis, CA',
      startYear: '2014',
      endYear: '2018',
      grade: 'Magna Cum Laude',
    },
  ],
  skills: 'UI/UX Design, User Research, Prototyping, Wireframing, Design Systems, Interaction Design, Accessibility (WCAG)',
  softSkills: 'Communication, Collaboration, Problem Solving, Leadership',
  tools: 'Figma, FigJam, Adobe Creative Suite, Notion, Jira, Miro',
  projects: [
    {
      id: 'p1',
      name: 'Fintrack Mobile App',
      description: 'Personal finance app concept focused on budgeting clarity and habit-building.',
      link: 'alexmorgan.design/fintrack',
      technologies: 'Figma, Prototyping, User Testing',
    },
  ],
  certifications: [
    { id: 'c1', name: 'Google UX Design Professional Certificate', issuer: 'Google', year: '2022' },
  ],
  languages: [
    { id: 'l1', name: 'English', proficiency: 'Native' },
    { id: 'l2', name: 'Spanish', proficiency: 'Conversational' },
  ],
  showProjects: true,
  showCertifications: true,
  showLanguages: true,
  template: 'modern',
  paperSize: 'A4',
}
