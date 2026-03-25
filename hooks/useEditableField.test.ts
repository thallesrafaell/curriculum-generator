import { describe, it, expect, vi } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { useEditableField } from '@/hooks/useEditableField'

describe('useEditableField', () => {
  it('deve inicializar com o valor fornecido', () => {
    // Cenário
    const onChange = vi.fn()

    // Ação
    const { result } = renderHook(() =>
      useEditableField({ initialValue: 'teste', onChange }),
    )

    // Validação
    expect(result.current.value).toBe('teste')
    expect(result.current.error).toBeUndefined()
  })

  it('deve atualizar valor e chamar onChange ao mudar', () => {
    // Cenário
    const onChange = vi.fn()
    const { result } = renderHook(() =>
      useEditableField({ initialValue: '', onChange }),
    )

    // Ação
    act(() => {
      result.current.handleChange('novo valor')
    })

    // Validação
    expect(result.current.value).toBe('novo valor')
    expect(onChange).toHaveBeenCalledWith('novo valor')
  })

  it('deve limpar erro ao digitar após erro', () => {
    // Cenário
    const onChange = vi.fn()
    const { result } = renderHook(() =>
      useEditableField({ initialValue: 'A', fieldType: 'name', onChange }),
    )

    act(() => {
      result.current.handleBlur()
    })
    expect(result.current.error).toBeDefined()

    // Ação
    act(() => {
      result.current.handleChange('Ana')
    })

    // Validação
    expect(result.current.error).toBeUndefined()
  })

  it('deve definir erro no blur quando valor inválido', () => {
    // Cenário
    const onChange = vi.fn()
    const { result } = renderHook(() =>
      useEditableField({ initialValue: 'A', fieldType: 'name', onChange }),
    )

    // Ação
    act(() => {
      result.current.handleBlur()
    })

    // Validação
    expect(result.current.error).toBeDefined()
  })

  it('deve limpar erro no blur quando valor válido', () => {
    // Cenário
    const onChange = vi.fn()
    const { result } = renderHook(() =>
      useEditableField({ initialValue: 'Ana Carolina', fieldType: 'name', onChange }),
    )

    // Ação
    act(() => {
      result.current.handleBlur()
    })

    // Validação
    expect(result.current.error).toBeUndefined()
  })

  it('não deve validar no blur quando fieldType não é fornecido', () => {
    // Cenário
    const onChange = vi.fn()
    const { result } = renderHook(() =>
      useEditableField({ initialValue: '', onChange }),
    )

    // Ação
    act(() => {
      result.current.handleBlur()
    })

    // Validação
    expect(result.current.error).toBeUndefined()
  })
})
