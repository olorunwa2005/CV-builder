import { defaultCVData, type CVData } from '../types/cv'

const KEY = 'cv-builder-draft-v1'

export function loadDraft(): CVData {
  try {
    const raw = localStorage.getItem(KEY)
    if (!raw) return defaultCVData
    const parsed = JSON.parse(raw) as Partial<CVData>
    // shallow merge to tolerate older drafts
    return {
      ...defaultCVData,
      ...parsed,
      personal: { ...defaultCVData.personal, ...(parsed.personal || {}) },
      experience: parsed.experience && parsed.experience.length > 0 ? parsed.experience : defaultCVData.experience,
      education: parsed.education && parsed.education.length > 0 ? parsed.education : defaultCVData.education,
      projects: parsed.projects || [],
      certifications: parsed.certifications || [],
      languages: parsed.languages || [],
      template: parsed.template === 'modern' ? 'modern' : 'classic',
      paperSize: parsed.paperSize === 'LETTER' ? 'LETTER' : 'A4',
    }
  } catch {
    return defaultCVData
  }
}

export function saveDraft(data: CVData) {
  try {
    localStorage.setItem(KEY, JSON.stringify(data))
  } catch {
    // ignore quota/private mode errors
  }
}

export function clearDraft() {
  try {
    localStorage.removeItem(KEY)
  } catch {
    // ignore
  }
}
