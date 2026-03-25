'use client'

import { Plus } from 'lucide-react'
import type { ReactNode } from 'react'

interface EditableSectionProps {
  title: string
  children: ReactNode
  onAdd?: () => void
  addLabel?: string
}

function EditableSection({ title, children, onAdd, addLabel = 'Adicionar' }: EditableSectionProps) {
  return (
    <section>
      <h2 className="resume-section-title">{title}</h2>
      {children}
      {onAdd && (
        <button
          type="button"
          onClick={onAdd}
          className="editable-add-section-btn"
        >
          <Plus size={14} />
          {addLabel}
        </button>
      )}
    </section>
  )
}

export { EditableSection }
