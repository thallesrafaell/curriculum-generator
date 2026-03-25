'use client'

import { useRef, useEffect } from 'react'

interface EditableTextProps {
  value: string
  onChange: (value: string) => void
  onBlur?: () => void
  error?: string
  placeholder?: string
  multiline?: boolean
  mask?: (value: string) => string
  className?: string
  inputClassName?: string
}

function EditableText({
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  multiline = false,
  mask,
  className = '',
  inputClassName = '',
}: EditableTextProps) {
  const inputRef = useRef<HTMLInputElement | HTMLTextAreaElement>(null)

  useEffect(() => {
    if (inputRef.current && inputRef.current.value !== value) {
      inputRef.current.value = value
    }
  }, [value])

  const baseClasses = [
    'editable-field',
    error ? 'editable-field-error' : '',
    inputClassName,
  ].filter(Boolean).join(' ')

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const raw = e.target.value
    const masked = mask ? mask(raw) : raw

    if (mask && inputRef.current) {
      inputRef.current.value = masked
    }

    onChange(masked)
  }

  const isInline = inputClassName.includes('editable-inline')
  const Wrapper = isInline ? 'span' : 'div'

  return (
    <Wrapper className={className}>
      {multiline ? (
        <textarea
          ref={inputRef as React.RefObject<HTMLTextAreaElement>}
          defaultValue={value}
          onChange={handleChange}
          onBlur={onBlur}
          placeholder={placeholder}
          className={baseClasses}
          rows={3}
        />
      ) : (
        <input
          ref={inputRef as React.RefObject<HTMLInputElement>}
          type="text"
          defaultValue={value}
          onChange={handleChange}
          onBlur={onBlur}
          placeholder={placeholder}
          className={baseClasses}
        />
      )}
      {error && <span className="editable-error">{error}</span>}
    </Wrapper>
  )
}

export { EditableText }
