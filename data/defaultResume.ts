import type { ResumeData } from '@/types/resume'

const DEFAULT_RESUME: ResumeData = {
  header: {
    name: '',
    title: '',
    contacts: [
      { type: 'location', label: 'Localização', value: '', },
      { type: 'phone', label: 'Telefone', value: '', href: '' },
      { type: 'email', label: 'Email', value: '', href: '' },
      { type: 'github', label: 'GitHub', value: '', href: '' },
      { type: 'linkedin', label: 'LinkedIn', value: '', href: '' },
    ],
  },
  about: '',
  experiences: [
    {
      id: crypto.randomUUID(),
      company: '',
      role: '',
      period: '',
      items: [''],
    },
  ],
  education: [
    {
      id: crypto.randomUUID(),
      course: '',
      institution: '',
      location: '',
      period: '',
    },
  ],
  skills: [
    { id: crypto.randomUUID(), category: '', items: '' },
  ],
  projects: [
    {
      id: crypto.randomUUID(),
      name: '',
      technologies: '',
      description: '',
      link: '',
    },
  ],
}

export { DEFAULT_RESUME }
