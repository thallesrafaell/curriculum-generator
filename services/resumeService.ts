import type { ResumeData } from '@/types/resume'

const STORAGE_KEY = 'curriculum-generator-data'

function saveResume(data: ResumeData): void {
  if (typeof window === 'undefined') return
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

function loadResume(): ResumeData | null {
  if (typeof window === 'undefined') return null

  const stored = localStorage.getItem(STORAGE_KEY)
  if (!stored) return null

  try {
    return JSON.parse(stored) as ResumeData
  } catch {
    return null
  }
}

function clearResume(): void {
  if (typeof window === 'undefined') return
  localStorage.removeItem(STORAGE_KEY)
}

function hasStoredResume(): boolean {
  if (typeof window === 'undefined') return false
  return localStorage.getItem(STORAGE_KEY) !== null
}

export { saveResume, loadResume, clearResume, hasStoredResume }
