import { describe, it, expect, beforeEach } from 'vitest'
import { saveResume, loadResume, clearResume, hasStoredResume } from '@/services/resumeService'
import type { ResumeData } from '@/types/resume'

const MOCK_RESUME: ResumeData = {
  header: {
    name: 'Teste',
    title: 'Dev',
    contacts: [{ type: 'email', label: 'Email', value: 'teste@email.com' }],
  },
  about: 'Sobre mim',
  experiences: [],
  education: [],
  skills: [],
  projects: [],
}

describe('resumeService', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe('saveResume', () => {
    it('deve salvar currículo no localStorage', () => {
      // Cenário
      const dados = MOCK_RESUME

      // Ação
      saveResume(dados)

      // Validação
      const armazenado = localStorage.getItem('curriculum-generator-data')
      expect(armazenado).not.toBeNull()
      expect(JSON.parse(armazenado!)).toEqual(dados)
    })
  })

  describe('loadResume', () => {
    it('deve retornar dados quando existem no localStorage', () => {
      // Cenário
      localStorage.setItem('curriculum-generator-data', JSON.stringify(MOCK_RESUME))

      // Ação
      const resultado = loadResume()

      // Validação
      expect(resultado).toEqual(MOCK_RESUME)
    })

    it('deve retornar null quando localStorage está vazio', () => {
      // Cenário — localStorage já limpo no beforeEach

      // Ação
      const resultado = loadResume()

      // Validação
      expect(resultado).toBeNull()
    })

    it('deve retornar null quando JSON é inválido', () => {
      // Cenário
      localStorage.setItem('curriculum-generator-data', 'json-invalido{{{')

      // Ação
      const resultado = loadResume()

      // Validação
      expect(resultado).toBeNull()
    })
  })

  describe('clearResume', () => {
    it('deve remover dados do localStorage', () => {
      // Cenário
      localStorage.setItem('curriculum-generator-data', JSON.stringify(MOCK_RESUME))

      // Ação
      clearResume()

      // Validação
      expect(localStorage.getItem('curriculum-generator-data')).toBeNull()
    })
  })

  describe('hasStoredResume', () => {
    it('deve retornar true quando existe currículo armazenado', () => {
      // Cenário
      localStorage.setItem('curriculum-generator-data', JSON.stringify(MOCK_RESUME))

      // Ação
      const resultado = hasStoredResume()

      // Validação
      expect(resultado).toBe(true)
    })

    it('deve retornar false quando não existe currículo armazenado', () => {
      // Cenário — localStorage já limpo no beforeEach

      // Ação
      const resultado = hasStoredResume()

      // Validação
      expect(resultado).toBe(false)
    })
  })
})
