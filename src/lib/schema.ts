import { z } from 'zod'

const optionalUrl = z.string().refine((v) => {
  if (!v.trim()) return true
  try {
    const u = v.startsWith('http') ? v : `https://${v}`
    new URL(u)
    return u.includes('.')
  } catch {
    return false
  }
}, 'Enter a valid URL')

export const cvSchema = z.object({
  personal: z.object({
    fullName: z.string().min(2, 'Full name is required'),
    title: z.string().min(2, 'Professional title is required'),
    email: z.string().min(1, 'Email is required').email('Enter a valid email address'),
    phone: z.string().min(7, 'Phone number is required'),
    location: z.string().optional().default(''),
    linkedin: optionalUrl.optional().default(''),
    website: optionalUrl.optional().default(''),
    photo: z.string().optional().default(''),
    showPhoto: z.boolean().default(false),
  }),
  summary: z.string().min(20, 'Please write a short summary (at least 20 characters)'),
  experience: z.array(z.object({
    id: z.string(),
    jobTitle: z.string().min(2, 'Job title is required'),
    company: z.string().min(2, 'Company is required'),
    location: z.string().optional().default(''),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string().optional().default(''),
    current: z.boolean().default(false),
    bullets: z.string().min(10, 'Add at least one responsibility or achievement'),
  })).min(1, 'Add at least one experience entry'),
  education: z.array(z.object({
    id: z.string(),
    degree: z.string().min(2, 'Degree/qualification is required'),
    institution: z.string().min(2, 'Institution is required'),
    location: z.string().optional().default(''),
    startYear: z.string().min(2, 'Start year is required'),
    endYear: z.string().min(2, 'End year is required'),
    grade: z.string().optional().default(''),
  })).min(1, 'Add at least one education entry'),
  skills: z.string().min(2, 'Add at least a few skills'),
  softSkills: z.string().optional().default(''),
  tools: z.string().optional().default(''),
  projects: z.array(z.object({
    id: z.string(),
    name: z.string(),
    description: z.string(),
    link: z.string(),
    technologies: z.string(),
  })).default([]),
  certifications: z.array(z.object({
    id: z.string(),
    name: z.string(),
    issuer: z.string(),
    year: z.string(),
  })).default([]),
  languages: z.array(z.object({
    id: z.string(),
    name: z.string(),
    proficiency: z.string(),
  })).default([]),
  showProjects: z.boolean().default(false),
  showCertifications: z.boolean().default(false),
  showLanguages: z.boolean().default(false),
  template: z.enum(['classic', 'modern']).default('classic'),
  paperSize: z.enum(['A4', 'LETTER']).default('A4'),
})

export type CVFormValues = z.infer<typeof cvSchema>

