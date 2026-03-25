import { describe, it, expect } from 'vitest'
import { formatContactValue, getContactHref } from '@/services/pdfService'
import type { Contact } from '@/types/resume'

describe('formatContactValue', () => {
  it('deve adicionar prefixo github.com/ para contato do tipo github', () => {
    // Cenário
    const contato: Contact = { type: 'github', label: 'GitHub', value: 'meuusuario' }

    // Ação
    const resultado = formatContactValue(contato)

    // Validação
    expect(resultado).toBe('github.com/meuusuario')
  })

  it('deve adicionar prefixo linkedin.com/in/ para contato do tipo linkedin', () => {
    // Cenário
    const contato: Contact = { type: 'linkedin', label: 'LinkedIn', value: 'meuusuario' }

    // Ação
    const resultado = formatContactValue(contato)

    // Validação
    expect(resultado).toBe('linkedin.com/in/meuusuario')
  })

  it('deve retornar valor sem prefixo para email', () => {
    // Cenário
    const contato: Contact = { type: 'email', label: 'Email', value: 'teste@email.com' }

    // Ação
    const resultado = formatContactValue(contato)

    // Validação
    expect(resultado).toBe('teste@email.com')
  })

  it('deve retornar valor sem prefixo para telefone', () => {
    // Cenário
    const contato: Contact = { type: 'phone', label: 'Telefone', value: '(11) 99999-0000' }

    // Ação
    const resultado = formatContactValue(contato)

    // Validação
    expect(resultado).toBe('(11) 99999-0000')
  })

  it('deve retornar valor sem prefixo para localização', () => {
    // Cenário
    const contato: Contact = { type: 'location', label: 'Localização', value: 'São Paulo, SP' }

    // Ação
    const resultado = formatContactValue(contato)

    // Validação
    expect(resultado).toBe('São Paulo, SP')
  })
})

describe('getContactHref', () => {
  it('deve retornar mailto: para email', () => {
    // Cenário
    const contato: Contact = { type: 'email', label: 'Email', value: 'teste@email.com' }

    // Ação
    const resultado = getContactHref(contato)

    // Validação
    expect(resultado).toBe('mailto:teste@email.com')
  })

  it('deve retornar https://github.com/ para github', () => {
    // Cenário
    const contato: Contact = { type: 'github', label: 'GitHub', value: 'meuusuario' }

    // Ação
    const resultado = getContactHref(contato)

    // Validação
    expect(resultado).toBe('https://github.com/meuusuario')
  })

  it('deve retornar https://linkedin.com/in/ para linkedin', () => {
    // Cenário
    const contato: Contact = { type: 'linkedin', label: 'LinkedIn', value: 'meuusuario' }

    // Ação
    const resultado = getContactHref(contato)

    // Validação
    expect(resultado).toBe('https://linkedin.com/in/meuusuario')
  })

  it('deve adicionar https:// para website sem protocolo', () => {
    // Cenário
    const contato: Contact = { type: 'website', label: 'Website', value: 'meusite.com' }

    // Ação
    const resultado = getContactHref(contato)

    // Validação
    expect(resultado).toBe('https://meusite.com')
  })

  it('deve manter https:// para website com protocolo', () => {
    // Cenário
    const contato: Contact = { type: 'website', label: 'Website', value: 'https://meusite.com' }

    // Ação
    const resultado = getContactHref(contato)

    // Validação
    expect(resultado).toBe('https://meusite.com')
  })

  it('deve retornar undefined para telefone', () => {
    // Cenário
    const contato: Contact = { type: 'phone', label: 'Telefone', value: '(11) 99999-0000' }

    // Ação
    const resultado = getContactHref(contato)

    // Validação
    expect(resultado).toBeUndefined()
  })

  it('deve retornar undefined para localização', () => {
    // Cenário
    const contato: Contact = { type: 'location', label: 'Localização', value: 'São Paulo' }

    // Ação
    const resultado = getContactHref(contato)

    // Validação
    expect(resultado).toBeUndefined()
  })

  it('deve retornar undefined quando valor é vazio', () => {
    // Cenário
    const contato: Contact = { type: 'email', label: 'Email', value: '' }

    // Ação
    const resultado = getContactHref(contato)

    // Validação
    expect(resultado).toBeUndefined()
  })
})
