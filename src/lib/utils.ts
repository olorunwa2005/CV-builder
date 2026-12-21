export function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4)
}

export function formatMonthYear(value: string): string {
  if (!value) return ''
  // expect YYYY-MM
  const [y, m] = value.split('-')
  if (!y || !m) return value
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
  const idx = parseInt(m, 10) - 1
  return `${months[idx] || m} ${y}`
}

export function formatYearRange(start: string, end: string): string {
  if (!start && !end) return ''
  if (start && !end) return start
  if (!start && end) return end
  return `${start} - ${end}`
}

export function sanitizeFilename(name: string): string {
  const base = name
    .trim()
    .replace(/[^a-zA-Z0-9\s-_]/g, '')
    .replace(/\s+/g, '_')
    .slice(0, 60)
  return base || 'CV'
}

export function isValidEmail(email: string): boolean {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
}

export function isValidPhone(phone: string): boolean {
  // permissive: digits, spaces, +, -, (), dots, min 7 chars
  return /^[+]?[\d\s().-]{7,20}$/.test(phone.trim())
}

export function isValidUrl(url: string): boolean {
  if (!url) return true
  try {
    const u = url.startsWith('http') ? url : `https://${url}`
    new URL(u)
    return /\./.test(u)
  } catch {
    return false
  }
}

export function normalizeUrl(url: string): string {
  if (!url) return ''
  const trimmed = url.trim()
  if (!trimmed) return ''
  if (/^https?:\/\//i.test(trimmed)) return trimmed
  return `https://${trimmed}`
}

export function displayUrl(url: string): string {
  return url.replace(/^https?:\/\//i, '').replace(/\/$/, '')
}

export function splitLines(text: string): string[] {
  return text
    .split('\n')
    .map((l) => l.replace(/^[\-\u2022*]\s*/, '').trim())
    .filter(Boolean)
}

export function splitComma(text: string): string[] {
  return text
    .split(',')
    .map((s) => s.trim())
    .filter(Boolean)
}
