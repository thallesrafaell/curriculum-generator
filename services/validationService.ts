import { z } from 'zod'

const nameSchema = z
  .string()
  .min(2, 'Nome deve ter pelo menos 2 caracteres')
  .regex(/^[a-zA-ZÀ-ÿ\s]+$/, 'Nome deve conter apenas letras')

const titleSchema = z
  .string()
  .min(3, 'Título deve ter pelo menos 3 caracteres')

const emailSchema = z
  .string()
  .min(1, 'Email é obrigatório')
  .email('Email inválido')

const phoneSchema = z
  .string()
  .regex(/^\(\d{2}\)\s\d{5}-\d{4}$/, 'Formato: (00) 00000-0000')
  .or(z.literal(''))

const urlSchema = z
  .string()
  .url('URL inválida')
  .or(z.literal(''))

const periodSchema = z
  .string()
  .min(4, 'Período é obrigatório')

const textSchema = z
  .string()
  .min(1, 'Campo obrigatório')

const FIELD_SCHEMAS = {
  name: nameSchema,
  title: titleSchema,
  email: emailSchema,
  phone: phoneSchema,
  url: urlSchema,
  period: periodSchema,
  text: textSchema,
} as const

type FieldType = keyof typeof FIELD_SCHEMAS

interface ValidationResult {
  success: boolean
  error?: string
}

function validateField(fieldType: FieldType, value: string): ValidationResult {
  const schema = FIELD_SCHEMAS[fieldType]
  const result = schema.safeParse(value)

  if (result.success) {
    return { success: true }
  }

  return {
    success: false,
    error: result.error.issues[0]?.message ?? 'Valor inválido',
  }
}

function phoneMask(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 11)

  if (digits.length <= 2) return digits
  if (digits.length <= 7) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`
}

function dateMask(value: string): string {
  const digits = value.replace(/\D/g, '').slice(0, 6)

  if (digits.length <= 2) return digits
  return `${digits.slice(0, 2)}/${digits.slice(2)}`
}

export { validateField, phoneMask, dateMask, FIELD_SCHEMAS }
export type { FieldType, ValidationResult }
