'use client'

import { memo, useState } from 'react'
import { MapPin, Phone, Mail, Globe, ExternalLink, FolderGit2, X, Plus } from 'lucide-react'
import { EditableText } from '@/components/editable/EditableText'
import { useResume, useResumeActions } from '@/hooks/useResume'
import { useEditableField } from '@/hooks/useEditableField'
import { ResumeActions } from '@/components/resume/ResumeActions'
import { phoneMask } from '@/services/validationService'
import type { Contact } from '@/types/resume'
import type { FieldType } from '@/services/validationService'

const CONTACT_ICONS = {
  location: MapPin,
  phone: Phone,
  email: Mail,
  github: FolderGit2,
  linkedin: ExternalLink,
  website: Globe,
} as const

const CONTACT_VALIDATION: Record<Contact['type'], FieldType | undefined> = {
  location: 'text',
  phone: 'phone',
  email: 'email',
  github: undefined,
  linkedin: undefined,
  website: 'url',
}

const AVAILABLE_CONTACTS: { type: Contact['type']; label: string }[] = [
  { type: 'location', label: 'Localização' },
  { type: 'phone', label: 'Telefone' },
  { type: 'email', label: 'Email' },
  { type: 'github', label: 'GitHub' },
  { type: 'linkedin', label: 'LinkedIn' },
  { type: 'website', label: 'Website' },
]

const CONTACT_PREFIXES: Partial<Record<Contact['type'], string>> = {
  github: 'github.com/',
  linkedin: 'linkedin.com/in/',
}

function ContactField({ contact, index, canRemove }: { contact: Contact; index: number; canRemove: boolean }) {
  const { updateContact, removeContact } = useResumeActions()
  const Icon = CONTACT_ICONS[contact.type]
  const fieldType = CONTACT_VALIDATION[contact.type]
  const prefix = CONTACT_PREFIXES[contact.type]

  const { error, handleChange, handleBlur } = useEditableField({
    initialValue: contact.value,
    fieldType,
    onChange: (value) => {
      updateContact(index, 'value', value)
      if (prefix) {
        updateContact(index, 'href', `https://${prefix}${value}`)
      }
    },
  })

  return (
    <span className="resume-contact-item">
      <Icon size={14} />
      {prefix ? (
        <span className="editable-inline-group editable-contact">
          <span className="editable-contact-prefix">{prefix}</span>
          <EditableText
            value={contact.value}
            onChange={handleChange}
            onBlur={handleBlur}
            error={error}
            placeholder="seu-usuario"
            inputClassName="editable-inline"
          />
        </span>
      ) : (
        <EditableText
          value={contact.value}
          onChange={handleChange}
          onBlur={handleBlur}
          error={error}
          placeholder={contact.label}
          mask={contact.type === 'phone' ? phoneMask : undefined}
          className="editable-contact"
        />
      )}
      {canRemove && (
        <button
          type="button"
          onClick={() => removeContact(index)}
          className="editable-remove-btn editable-remove-contact"
          aria-label={`Remover ${contact.label}`}
        >
          <X size={12} />
        </button>
      )}
    </span>
  )
}

function AddContactButton() {
  const { state } = useResume()
  const { addContact } = useResumeActions()
  const [open, setOpen] = useState(false)

  const existingTypes = state.header.contacts.map((c) => c.type)
  const available = AVAILABLE_CONTACTS.filter((c) => !existingTypes.includes(c.type))

  if (available.length === 0) return null

  const handleAdd = (item: { type: Contact['type']; label: string }) => {
    addContact({ type: item.type, label: item.label, value: '', href: '' })
    setOpen(false)
  }

  return (
    <div className="editable-add-contact-wrapper">
      {open ? (
        <div className="editable-add-contact-options">
          {available.map((item) => {
            const Icon = CONTACT_ICONS[item.type]
            return (
              <button
                key={item.type}
                type="button"
                onClick={() => handleAdd(item)}
                className="editable-add-contact-option"
              >
                <Icon size={12} />
                {item.label}
              </button>
            )
          })}
          <button
            type="button"
            onClick={() => setOpen(false)}
            className="editable-add-contact-option editable-add-contact-cancel"
          >
            Cancelar
          </button>
        </div>
      ) : (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="editable-add-btn"
        >
          <Plus size={12} />
          Adicionar contato
        </button>
      )}
    </div>
  )
}

function ResumeHeader() {
  const { state } = useResume()
  const { updateName, updateTitle } = useResumeActions()

  const nameField = useEditableField({
    initialValue: state.header.name,
    fieldType: 'name',
    onChange: updateName,
  })

  const titleField = useEditableField({
    initialValue: state.header.title,
    fieldType: 'title',
    onChange: updateTitle,
  })

  return (
    <header className="resume-header">
      <div className="resume-header-row">
        <div>
          <EditableText
            value={state.header.name}
            onChange={nameField.handleChange}
            onBlur={nameField.handleBlur}
            error={nameField.error}
            placeholder="Seu nome"
            inputClassName="editable-name"
          />
          <EditableText
            value={state.header.title}
            onChange={titleField.handleChange}
            onBlur={titleField.handleBlur}
            error={titleField.error}
            placeholder="Sua profissão"
            inputClassName="editable-role"
          />
        </div>
        <ResumeActions />
      </div>
      <div className="resume-contact-list">
        {state.header.contacts.map((contact, i) => (
          <ContactField
            key={`${contact.type}-${i}`}
            contact={contact}
            index={i}
            canRemove={state.header.contacts.length > 1}
          />
        ))}
        <AddContactButton />
      </div>
    </header>
  )
}

const MemoizedResumeHeader = memo(ResumeHeader)
export { MemoizedResumeHeader as ResumeHeader }
