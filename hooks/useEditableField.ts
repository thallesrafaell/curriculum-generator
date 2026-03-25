'use client'

import { useState, useCallback } from 'react'
import { validateField } from '@/services/validationService'
import type { FieldType } from '@/services/validationService'

interface UseEditableFieldOptions {
  initialValue: string
  fieldType?: FieldType
  onChange: (value: string) => void
}

interface UseEditableFieldReturn {
  value: string
  error: string | undefined
  handleChange: (newValue: string) => void
  handleBlur: () => void
}

function useEditableField({ initialValue, fieldType, onChange }: UseEditableFieldOptions): UseEditableFieldReturn {
  const [value, setValue] = useState(initialValue)
  const [error, setError] = useState<string | undefined>(undefined)

  const handleChange = useCallback((newValue: string) => {
    setValue(newValue)
    onChange(newValue)
    if (error) setError(undefined)
  }, [onChange, error])

  const handleBlur = useCallback(() => {
    if (!fieldType) return

    const result = validateField(fieldType, value)
    if (!result.success) {
      setError(result.error)
    } else {
      setError(undefined)
    }
  }, [fieldType, value])

  return { value, error, handleChange, handleBlur }
}

export { useEditableField }
export type { UseEditableFieldOptions, UseEditableFieldReturn }
