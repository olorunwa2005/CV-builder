import { uid } from '../lib/utils'

export interface PersonalInfo {
  fullName: string
  title: string
  email: string
  phone: string
  location: string
  linkedin: string
  website: string
  photo: string // data URL
  showPhoto: boolean
}

export interface Experience {
  id: string
  jobTitle: string
  company: string
  location: string
  startDate: string
  endDate: string
  current: boolean
  bullets: string
}

export interface Education {
  id: string
  degree: string
  institution: string
  location: string
  startYear: string
  endYear: string
  grade: string
}

export interface Project {
  id: string
  name: string
  description: string
  link: string
  technologies: string
}

export interface Certification {
  id: string
  name: string
  issuer: string
  year: string
}

export interface Language {
  id: string
  name: string
  proficiency: string
}

export type CVTemplate = 'classic' | 'modern'
export type PaperSize = 'A4' | 'LETTER'

export interface CVData {
  personal: PersonalInfo
  summary: string
  experience: Experience[]
  education: Education[]
  skills: string
  softSkills: string
  tools: string
  projects: Project[]
  certifications: Certification[]
  languages: Language[]
  showProjects: boolean
  showCertifications: boolean
  showLanguages: boolean
  template: CVTemplate
  paperSize: PaperSize
}

export const emptyExperience = (): Experience => ({
  id: uid(),
  jobTitle: '',
  company: '',
  location: '',
  startDate: '',
  endDate: '',
  current: false,
  bullets: '',
})

export const emptyEducation = (): Education => ({
  id: uid(),
  degree: '',
  institution: '',
  location: '',
  startYear: '',
  endYear: '',
  grade: '',
})

export const emptyProject = (): Project => ({
  id: uid(),
  name: '',
  description: '',
  link: '',
  technologies: '',
})

export const emptyCertification = (): Certification => ({
  id: uid(),
  name: '',
  issuer: '',
  year: '',
})

export const emptyLanguage = (): Language => ({
  id: uid(),
  name: '',
  proficiency: 'Professional',
})

export const defaultCVData: CVData = {
  personal: {
    fullName: '',
    title: '',
    email: '',
    phone: '',
    location: '',
    linkedin: '',
    website: '',
    photo: '',
    showPhoto: false,
  },
  summary: '',
  experience: [emptyExperience()],
  education: [emptyEducation()],
  skills: '',
  softSkills: '',
  tools: '',
  projects: [],
  certifications: [],
  languages: [],
  showProjects: false,
  showCertifications: false,
  showLanguages: false,
  template: 'classic',
  paperSize: 'A4',
}


