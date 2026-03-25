import { describe, it, expect } from 'vitest'
import { resumeReducer } from '@/hooks/useResume'
import { DEFAULT_RESUME } from '@/data/defaultResume'
import type { ResumeData } from '@/types/resume'

const INITIAL_STATE: ResumeData = {
  header: {
    name: 'João',
    title: 'Dev',
    contacts: [
      { type: 'email', label: 'Email', value: 'joao@email.com' },
      { type: 'github', label: 'GitHub', value: 'joao' },
    ],
  },
  about: 'Sobre mim',
  experiences: [
    { id: 'exp-1', company: 'Empresa A', role: 'Dev', period: '01/2024 - Presente', items: ['Item 1', 'Item 2'] },
  ],
  education: [
    { id: 'edu-1', course: 'ADS', institution: 'UNIUBE', location: 'Uberlândia', period: '2025' },
  ],
  skills: [
    { id: 'sk-1', category: 'Frontend', items: 'React, Next.js' },
  ],
  projects: [
    { id: 'pj-1', name: 'Projeto A', technologies: 'React', description: 'Desc', link: '' },
  ],
}

describe('resumeReducer', () => {
  describe('header', () => {
    it('deve atualizar o nome', () => {
      // Cenário
      const action = { type: 'UPDATE_HEADER_NAME' as const, payload: 'Maria' }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.header.name).toBe('Maria')
    })

    it('deve atualizar o título', () => {
      // Cenário
      const action = { type: 'UPDATE_HEADER_TITLE' as const, payload: 'Designer' }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.header.title).toBe('Designer')
    })

    it('deve atualizar um contato', () => {
      // Cenário
      const action = { type: 'UPDATE_CONTACT' as const, payload: { index: 0, field: 'value' as const, value: 'novo@email.com' } }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.header.contacts[0].value).toBe('novo@email.com')
    })

    it('deve adicionar um contato', () => {
      // Cenário
      const novoContato = { type: 'phone' as const, label: 'Telefone', value: '(11) 99999-0000' }
      const action = { type: 'ADD_CONTACT' as const, payload: novoContato }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.header.contacts).toHaveLength(3)
      expect(estado.header.contacts[2].type).toBe('phone')
    })

    it('deve remover um contato', () => {
      // Cenário
      const action = { type: 'REMOVE_CONTACT' as const, payload: 1 }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.header.contacts).toHaveLength(1)
      expect(estado.header.contacts[0].type).toBe('email')
    })
  })

  describe('about', () => {
    it('deve atualizar o texto sobre', () => {
      // Cenário
      const action = { type: 'UPDATE_ABOUT' as const, payload: 'Novo texto' }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.about).toBe('Novo texto')
    })
  })

  describe('experiences', () => {
    it('deve adicionar uma experiência', () => {
      // Cenário
      const action = { type: 'ADD_EXPERIENCE' as const }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.experiences).toHaveLength(2)
      expect(estado.experiences[1].id).toBeDefined()
    })

    it('deve remover uma experiência', () => {
      // Cenário
      const action = { type: 'REMOVE_EXPERIENCE' as const, payload: 'exp-1' }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.experiences).toHaveLength(0)
    })

    it('deve atualizar campo de uma experiência', () => {
      // Cenário
      const action = { type: 'UPDATE_EXPERIENCE' as const, payload: { id: 'exp-1', field: 'company' as const, value: 'Empresa B' } }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.experiences[0].company).toBe('Empresa B')
    })

    it('deve atualizar item de uma experiência', () => {
      // Cenário
      const action = { type: 'UPDATE_EXPERIENCE_ITEM' as const, payload: { id: 'exp-1', index: 0, value: 'Item atualizado' } }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.experiences[0].items[0]).toBe('Item atualizado')
    })

    it('deve adicionar item a uma experiência', () => {
      // Cenário
      const action = { type: 'ADD_EXPERIENCE_ITEM' as const, payload: { id: 'exp-1' } }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.experiences[0].items).toHaveLength(3)
    })

    it('deve remover item de uma experiência', () => {
      // Cenário
      const action = { type: 'REMOVE_EXPERIENCE_ITEM' as const, payload: { id: 'exp-1', index: 0 } }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.experiences[0].items).toHaveLength(1)
      expect(estado.experiences[0].items[0]).toBe('Item 2')
    })
  })

  describe('education', () => {
    it('deve adicionar uma formação', () => {
      // Cenário
      const action = { type: 'ADD_EDUCATION' as const }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.education).toHaveLength(2)
    })

    it('deve remover uma formação', () => {
      // Cenário
      const action = { type: 'REMOVE_EDUCATION' as const, payload: 'edu-1' }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.education).toHaveLength(0)
    })

    it('deve atualizar campo de uma formação', () => {
      // Cenário
      const action = { type: 'UPDATE_EDUCATION' as const, payload: { id: 'edu-1', field: 'course' as const, value: 'Engenharia' } }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.education[0].course).toBe('Engenharia')
    })
  })

  describe('skills', () => {
    it('deve adicionar uma habilidade', () => {
      // Cenário
      const action = { type: 'ADD_SKILL' as const }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.skills).toHaveLength(2)
    })

    it('deve remover uma habilidade', () => {
      // Cenário
      const action = { type: 'REMOVE_SKILL' as const, payload: 'sk-1' }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.skills).toHaveLength(0)
    })

    it('deve atualizar campo de uma habilidade', () => {
      // Cenário
      const action = { type: 'UPDATE_SKILL' as const, payload: { id: 'sk-1', field: 'items' as const, value: 'Vue, Angular' } }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.skills[0].items).toBe('Vue, Angular')
    })
  })

  describe('projects', () => {
    it('deve adicionar um projeto', () => {
      // Cenário
      const action = { type: 'ADD_PROJECT' as const }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.projects).toHaveLength(2)
    })

    it('deve remover um projeto', () => {
      // Cenário
      const action = { type: 'REMOVE_PROJECT' as const, payload: 'pj-1' }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.projects).toHaveLength(0)
    })

    it('deve atualizar campo de um projeto', () => {
      // Cenário
      const action = { type: 'UPDATE_PROJECT' as const, payload: { id: 'pj-1', field: 'name' as const, value: 'Novo Projeto' } }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.projects[0].name).toBe('Novo Projeto')
    })
  })

  describe('global', () => {
    it('deve carregar currículo externo', () => {
      // Cenário
      const novoCurriculo: ResumeData = { ...INITIAL_STATE, about: 'Carregado' }
      const action = { type: 'LOAD_RESUME' as const, payload: novoCurriculo }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado.about).toBe('Carregado')
    })

    it('deve resetar para o estado padrão', () => {
      // Cenário
      const action = { type: 'RESET_RESUME' as const }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado).toEqual(DEFAULT_RESUME)
    })

    it('não deve alterar estado para action desconhecida', () => {
      // Cenário
      const action = { type: 'ACTION_INEXISTENTE' as never }

      // Ação
      const estado = resumeReducer(INITIAL_STATE, action)

      // Validação
      expect(estado).toEqual(INITIAL_STATE)
    })
  })
})
