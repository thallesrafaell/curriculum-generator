interface Contact {
  type: 'location' | 'phone' | 'email' | 'github' | 'linkedin' | 'website'
  label: string
  value: string
  href?: string
}

interface Experience {
  id: string
  company: string
  role: string
  period: string
  items: string[]
}

interface Education {
  id: string
  course: string
  institution: string
  location: string
  period: string
}

interface SkillCategory {
  id: string
  category: string
  items: string
}

interface Project {
  id: string
  name: string
  technologies: string
  description: string
  link?: string
  repo?: string
}

interface ResumeData {
  header: {
    name: string
    title: string
    contacts: Contact[]
  }
  about: string
  experiences: Experience[]
  education: Education[]
  skills: SkillCategory[]
  projects: Project[]
}

type ResumeAction =
  | { type: 'UPDATE_HEADER'; payload: Partial<ResumeData['header']> }
  | { type: 'UPDATE_HEADER_NAME'; payload: string }
  | { type: 'UPDATE_HEADER_TITLE'; payload: string }
  | { type: 'UPDATE_CONTACT'; payload: { index: number; field: keyof Contact; value: string } }
  | { type: 'ADD_CONTACT'; payload: Contact }
  | { type: 'REMOVE_CONTACT'; payload: number }
  | { type: 'UPDATE_ABOUT'; payload: string }
  | { type: 'ADD_EXPERIENCE' }
  | { type: 'UPDATE_EXPERIENCE'; payload: { id: string; field: keyof Experience; value: string | string[] } }
  | { type: 'UPDATE_EXPERIENCE_ITEM'; payload: { id: string; index: number; value: string } }
  | { type: 'ADD_EXPERIENCE_ITEM'; payload: { id: string } }
  | { type: 'REMOVE_EXPERIENCE_ITEM'; payload: { id: string; index: number } }
  | { type: 'REMOVE_EXPERIENCE'; payload: string }
  | { type: 'ADD_EDUCATION' }
  | { type: 'UPDATE_EDUCATION'; payload: { id: string; field: keyof Education; value: string } }
  | { type: 'REMOVE_EDUCATION'; payload: string }
  | { type: 'UPDATE_SKILL'; payload: { id: string; field: keyof SkillCategory; value: string } }
  | { type: 'ADD_SKILL' }
  | { type: 'REMOVE_SKILL'; payload: string }
  | { type: 'ADD_PROJECT' }
  | { type: 'UPDATE_PROJECT'; payload: { id: string; field: keyof Project; value: string } }
  | { type: 'REMOVE_PROJECT'; payload: string }
  | { type: 'LOAD_RESUME'; payload: ResumeData }
  | { type: 'RESET_RESUME' }

export type {
  Contact,
  Experience,
  Education,
  SkillCategory,
  Project,
  ResumeData,
  ResumeAction,
}
