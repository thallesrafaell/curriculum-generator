import { describe, it, expect } from 'vitest'
import { validateField, phoneMask, dateMask } from '@/services/validationService'

describe('validateField', () => {
  describe('name', () => {
    it('deve aceitar nome com letras e acentos', () => {
      // Cenário
      const nome = 'José da Silva'

      // Ação
      const resultado = validateField('name', nome)

      // Validação
      expect(resultado.success).toBe(true)
    })

    it('deve rejeitar nome com números', () => {
      // Cenário
      const nome = 'José 123'

      // Ação
      const resultado = validateField('name', nome)

      // Validação
      expect(resultado.success).toBe(false)
      expect(resultado.error).toBeDefined()
    })

    it('deve rejeitar nome com menos de 2 caracteres', () => {
      // Cenário
      const nome = 'A'

      // Ação
      const resultado = validateField('name', nome)

      // Validação
      expect(resultado.success).toBe(false)
    })

    it('deve aceitar nome com acentos e cedilha', () => {
      // Cenário
      const nome = 'João Conceição'

      // Ação
      const resultado = validateField('name', nome)

      // Validação
      expect(resultado.success).toBe(true)
    })
  })

  describe('title', () => {
    it('deve aceitar título com 3 ou mais caracteres', () => {
      // Cenário
      const titulo = 'Desenvolvedor Full Stack'

      // Ação
      const resultado = validateField('title', titulo)

      // Validação
      expect(resultado.success).toBe(true)
    })

    it('deve rejeitar título com menos de 3 caracteres', () => {
      // Cenário
      const titulo = 'AB'

      // Ação
      const resultado = validateField('title', titulo)

      // Validação
      expect(resultado.success).toBe(false)
    })
  })

  describe('email', () => {
    it('deve aceitar email válido', () => {
      // Cenário
      const email = 'teste@email.com'

      // Ação
      const resultado = validateField('email', email)

      // Validação
      expect(resultado.success).toBe(true)
    })

    it('deve rejeitar email inválido', () => {
      // Cenário
      const email = 'invalido'

      // Ação
      const resultado = validateField('email', email)

      // Validação
      expect(resultado.success).toBe(false)
    })

    it('deve rejeitar email vazio', () => {
      // Cenário
      const email = ''

      // Ação
      const resultado = validateField('email', email)

      // Validação
      expect(resultado.success).toBe(false)
    })
  })

  describe('phone', () => {
    it('deve aceitar telefone no formato correto', () => {
      // Cenário
      const telefone = '(34) 99765-3710'

      // Ação
      const resultado = validateField('phone', telefone)

      // Validação
      expect(resultado.success).toBe(true)
    })

    it('deve aceitar telefone vazio', () => {
      // Cenário
      const telefone = ''

      // Ação
      const resultado = validateField('phone', telefone)

      // Validação
      expect(resultado.success).toBe(true)
    })

    it('deve rejeitar telefone em formato incorreto', () => {
      // Cenário
      const telefone = '34997653710'

      // Ação
      const resultado = validateField('phone', telefone)

      // Validação
      expect(resultado.success).toBe(false)
    })
  })

  describe('url', () => {
    it('deve aceitar URL válida', () => {
      // Cenário
      const url = 'https://exemplo.com'

      // Ação
      const resultado = validateField('url', url)

      // Validação
      expect(resultado.success).toBe(true)
    })

    it('deve aceitar URL vazia', () => {
      // Cenário
      const url = ''

      // Ação
      const resultado = validateField('url', url)

      // Validação
      expect(resultado.success).toBe(true)
    })

    it('deve rejeitar URL inválida', () => {
      // Cenário
      const url = 'nao-eh-url'

      // Ação
      const resultado = validateField('url', url)

      // Validação
      expect(resultado.success).toBe(false)
    })
  })

  describe('text', () => {
    it('deve aceitar texto não vazio', () => {
      // Cenário
      const texto = 'Qualquer texto'

      // Ação
      const resultado = validateField('text', texto)

      // Validação
      expect(resultado.success).toBe(true)
    })

    it('deve rejeitar texto vazio', () => {
      // Cenário
      const texto = ''

      // Ação
      const resultado = validateField('text', texto)

      // Validação
      expect(resultado.success).toBe(false)
    })
  })
})

describe('phoneMask', () => {
  it('deve retornar apenas dígitos quando menos de 3', () => {
    // Cenário
    const input = '34'

    // Ação
    const resultado = phoneMask(input)

    // Validação
    expect(resultado).toBe('34')
  })

  it('deve formatar com DDD quando entre 3 e 7 dígitos', () => {
    // Cenário
    const input = '34997'

    // Ação
    const resultado = phoneMask(input)

    // Validação
    expect(resultado).toBe('(34) 997')
  })

  it('deve formatar completo com 11 dígitos', () => {
    // Cenário
    const input = '34997653710'

    // Ação
    const resultado = phoneMask(input)

    // Validação
    expect(resultado).toBe('(34) 99765-3710')
  })

  it('deve limitar a 11 dígitos', () => {
    // Cenário
    const input = '349976537101234'

    // Ação
    const resultado = phoneMask(input)

    // Validação
    expect(resultado).toBe('(34) 99765-3710')
  })

  it('deve remover caracteres não numéricos', () => {
    // Cenário
    const input = '(34) 99765-3710'

    // Ação
    const resultado = phoneMask(input)

    // Validação
    expect(resultado).toBe('(34) 99765-3710')
  })
})

describe('dateMask', () => {
  it('deve retornar apenas dígitos quando menos de 3', () => {
    // Cenário
    const input = '02'

    // Ação
    const resultado = dateMask(input)

    // Validação
    expect(resultado).toBe('02')
  })

  it('deve formatar com barra quando 3 ou mais dígitos', () => {
    // Cenário
    const input = '022025'

    // Ação
    const resultado = dateMask(input)

    // Validação
    expect(resultado).toBe('02/2025')
  })

  it('deve limitar a 6 dígitos', () => {
    // Cenário
    const input = '02202599'

    // Ação
    const resultado = dateMask(input)

    // Validação
    expect(resultado).toBe('02/2025')
  })
})
