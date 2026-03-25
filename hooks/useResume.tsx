'use client'

import { createContext, useContext, useReducer, useEffect, useRef, useCallback } from 'react'
import type { ReactNode } from 'react'
import type { ResumeData, ResumeAction } from '@/types/resume'
import { DEFAULT_RESUME } from '@/data/defaultResume'
import { getRandomSampleResume } from '@/data/sampleResumes'
import { saveResume, loadResume, hasStoredResume, clearResume } from '@/services/resumeService'

function resumeReducer(state: ResumeData, action: ResumeAction): ResumeData {
  switch (action.type) {
    case 'UPDATE_HEADER_NAME':
      return { ...state, header: { ...state.header, name: action.payload } }

    case 'UPDATE_HEADER_TITLE':
      return { ...state, header: { ...state.header, title: action.payload } }

    case 'UPDATE_HEADER':
      return { ...state, header: { ...state.header, ...action.payload } }

    case 'UPDATE_CONTACT': {
      const contacts = [...state.header.contacts]
      const contact = contacts[action.payload.index]
      if (contact) {
        contacts[action.payload.index] = { ...contact, [action.payload.field]: action.payload.value }
      }
      return { ...state, header: { ...state.header, contacts } }
    }

    case 'ADD_CONTACT':
      return {
        ...state,
        header: { ...state.header, contacts: [...state.header.contacts, action.payload] },
      }

    case 'REMOVE_CONTACT': {
      const contacts = state.header.contacts.filter((_, i) => i !== action.payload)
      return { ...state, header: { ...state.header, contacts } }
    }

    case 'UPDATE_ABOUT':
      return { ...state, about: action.payload }

    case 'ADD_EXPERIENCE':
      return {
        ...state,
        experiences: [
          ...state.experiences,
          {
            id: crypto.randomUUID(),
            company: '',
            role: '',
            period: '',
            items: [''],
          },
        ],
      }

    case 'UPDATE_EXPERIENCE': {
      const experiences = state.experiences.map((exp) =>
        exp.id === action.payload.id
          ? { ...exp, [action.payload.field]: action.payload.value }
          : exp,
      )
      return { ...state, experiences }
    }

    case 'UPDATE_EXPERIENCE_ITEM': {
      const experiences = state.experiences.map((exp) => {
        if (exp.id !== action.payload.id) return exp
        const items = [...exp.items]
        items[action.payload.index] = action.payload.value
        return { ...exp, items }
      })
      return { ...state, experiences }
    }

    case 'ADD_EXPERIENCE_ITEM': {
      const experiences = state.experiences.map((exp) =>
        exp.id === action.payload.id
          ? { ...exp, items: [...exp.items, ''] }
          : exp,
      )
      return { ...state, experiences }
    }

    case 'REMOVE_EXPERIENCE_ITEM': {
      const experiences = state.experiences.map((exp) => {
        if (exp.id !== action.payload.id) return exp
        const items = exp.items.filter((_, i) => i !== action.payload.index)
        return { ...exp, items }
      })
      return { ...state, experiences }
    }

    case 'REMOVE_EXPERIENCE':
      return { ...state, experiences: state.experiences.filter((e) => e.id !== action.payload) }

    case 'ADD_EDUCATION':
      return {
        ...state,
        education: [
          ...state.education,
          {
            id: crypto.randomUUID(),
            course: '',
            institution: '',
            location: '',
            period: '',
          },
        ],
      }

    case 'UPDATE_EDUCATION': {
      const education = state.education.map((edu) =>
        edu.id === action.payload.id
          ? { ...edu, [action.payload.field]: action.payload.value }
          : edu,
      )
      return { ...state, education }
    }

    case 'REMOVE_EDUCATION':
      return { ...state, education: state.education.filter((e) => e.id !== action.payload) }

    case 'UPDATE_SKILL': {
      const skills = state.skills.map((skill) =>
        skill.id === action.payload.id
          ? { ...skill, [action.payload.field]: action.payload.value }
          : skill,
      )
      return { ...state, skills }
    }

    case 'ADD_SKILL':
      return {
        ...state,
        skills: [
          ...state.skills,
          { id: crypto.randomUUID(), category: '', items: '' },
        ],
      }

    case 'REMOVE_SKILL':
      return { ...state, skills: state.skills.filter((s) => s.id !== action.payload) }

    case 'ADD_PROJECT':
      return {
        ...state,
        projects: [
          ...state.projects,
          {
            id: crypto.randomUUID(),
            name: '',
            technologies: '',
            description: '',
          },
        ],
      }

    case 'UPDATE_PROJECT': {
      const projects = state.projects.map((proj) =>
        proj.id === action.payload.id
          ? { ...proj, [action.payload.field]: action.payload.value }
          : proj,
      )
      return { ...state, projects }
    }

    case 'REMOVE_PROJECT':
      return { ...state, projects: state.projects.filter((p) => p.id !== action.payload) }

    case 'LOAD_RESUME':
      return action.payload

    case 'RESET_RESUME':
      return DEFAULT_RESUME

    default:
      return state
  }
}

interface ResumeContextValue {
  state: ResumeData
  dispatch: React.Dispatch<ResumeAction>
}

const ResumeContext = createContext<ResumeContextValue | null>(null)

function ResumeProvider({ children }: { children: ReactNode }) {
  const [state, dispatch] = useReducer(resumeReducer, DEFAULT_RESUME)
  const isInitialized = useRef(false)
  const isSampleData = useRef(false)
  const userHasEdited = useRef(false)
  const debounceTimer = useRef<ReturnType<typeof setTimeout>>(null)

  useEffect(() => {
    const stored = loadResume()
    if (stored) {
      dispatch({ type: 'LOAD_RESUME', payload: stored })
    } else {
      const sample = getRandomSampleResume()
      dispatch({ type: 'LOAD_RESUME', payload: sample })
      isSampleData.current = true
    }
    isInitialized.current = true
  }, [])

  useEffect(() => {
    if (!isInitialized.current) return

    if (isSampleData.current) {
      isSampleData.current = false
      userHasEdited.current = false
      return
    }

    userHasEdited.current = true

    if (debounceTimer.current) {
      clearTimeout(debounceTimer.current)
    }

    debounceTimer.current = setTimeout(() => {
      if (userHasEdited.current) {
        saveResume(state)
      }
    }, 1000)

    return () => {
      if (debounceTimer.current) {
        clearTimeout(debounceTimer.current)
      }
    }
  }, [state])

  return (
    <ResumeContext value={{ state, dispatch }}>
      {children}
    </ResumeContext>
  )
}

function useResume(): ResumeContextValue {
  const context = useContext(ResumeContext)
  if (!context) {
    throw new Error('useResume deve ser usado dentro de ResumeProvider')
  }
  return context
}

function useResumeActions() {
  const { dispatch } = useResume()

  const updateName = useCallback((value: string) => {
    dispatch({ type: 'UPDATE_HEADER_NAME', payload: value })
  }, [dispatch])

  const updateTitle = useCallback((value: string) => {
    dispatch({ type: 'UPDATE_HEADER_TITLE', payload: value })
  }, [dispatch])

  const updateContact = useCallback((index: number, field: keyof import('@/types/resume').Contact, value: string) => {
    dispatch({ type: 'UPDATE_CONTACT', payload: { index, field, value } })
  }, [dispatch])

  const addContact = useCallback((contact: import('@/types/resume').Contact) => {
    dispatch({ type: 'ADD_CONTACT', payload: contact })
  }, [dispatch])

  const removeContact = useCallback((index: number) => {
    dispatch({ type: 'REMOVE_CONTACT', payload: index })
  }, [dispatch])

  const updateAbout = useCallback((value: string) => {
    dispatch({ type: 'UPDATE_ABOUT', payload: value })
  }, [dispatch])

  const addExperience = useCallback(() => {
    dispatch({ type: 'ADD_EXPERIENCE' })
  }, [dispatch])

  const updateExperience = useCallback((id: string, field: keyof import('@/types/resume').Experience, value: string | string[]) => {
    dispatch({ type: 'UPDATE_EXPERIENCE', payload: { id, field, value } })
  }, [dispatch])

  const updateExperienceItem = useCallback((id: string, index: number, value: string) => {
    dispatch({ type: 'UPDATE_EXPERIENCE_ITEM', payload: { id, index, value } })
  }, [dispatch])

  const addExperienceItem = useCallback((id: string) => {
    dispatch({ type: 'ADD_EXPERIENCE_ITEM', payload: { id } })
  }, [dispatch])

  const removeExperienceItem = useCallback((id: string, index: number) => {
    dispatch({ type: 'REMOVE_EXPERIENCE_ITEM', payload: { id, index } })
  }, [dispatch])

  const removeExperience = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_EXPERIENCE', payload: id })
  }, [dispatch])

  const addEducation = useCallback(() => {
    dispatch({ type: 'ADD_EDUCATION' })
  }, [dispatch])

  const updateEducation = useCallback((id: string, field: keyof import('@/types/resume').Education, value: string) => {
    dispatch({ type: 'UPDATE_EDUCATION', payload: { id, field, value } })
  }, [dispatch])

  const removeEducation = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_EDUCATION', payload: id })
  }, [dispatch])

  const updateSkill = useCallback((id: string, field: keyof import('@/types/resume').SkillCategory, value: string) => {
    dispatch({ type: 'UPDATE_SKILL', payload: { id, field, value } })
  }, [dispatch])

  const addSkill = useCallback(() => {
    dispatch({ type: 'ADD_SKILL' })
  }, [dispatch])

  const removeSkill = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_SKILL', payload: id })
  }, [dispatch])

  const addProject = useCallback(() => {
    dispatch({ type: 'ADD_PROJECT' })
  }, [dispatch])

  const updateProject = useCallback((id: string, field: keyof import('@/types/resume').Project, value: string) => {
    dispatch({ type: 'UPDATE_PROJECT', payload: { id, field, value } })
  }, [dispatch])

  const removeProject = useCallback((id: string) => {
    dispatch({ type: 'REMOVE_PROJECT', payload: id })
  }, [dispatch])

  const resetResume = useCallback(() => {
    clearResume()
    dispatch({ type: 'RESET_RESUME' })
  }, [dispatch])

  return {
    updateName,
    updateTitle,
    updateContact,
    addContact,
    removeContact,
    updateAbout,
    addExperience,
    updateExperience,
    updateExperienceItem,
    addExperienceItem,
    removeExperienceItem,
    removeExperience,
    addEducation,
    updateEducation,
    removeEducation,
    updateSkill,
    addSkill,
    removeSkill,
    addProject,
    updateProject,
    removeProject,
    resetResume,
  }
}

export { resumeReducer, ResumeProvider, useResume, useResumeActions }
