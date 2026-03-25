'use client'

import { memo } from 'react'
import { X } from 'lucide-react'
import { EditableText } from '@/components/editable/EditableText'
import { EditableList } from '@/components/editable/EditableList'
import { EditableSection } from '@/components/editable/EditableSection'
import { EditablePeriod } from '@/components/editable/EditablePeriod'
import { useResume, useResumeActions } from '@/hooks/useResume'

function ResumeExperience() {
  const { state } = useResume()
  const {
    addExperience,
    updateExperience,
    updateExperienceItem,
    addExperienceItem,
    removeExperienceItem,
    removeExperience,
  } = useResumeActions()

  return (
    <EditableSection
      title="Experiência Profissional"
      onAdd={addExperience}
      addLabel="Adicionar experiência"
    >
      {state.experiences.map((exp) => (
        <div key={exp.id} className="resume-entry editable-entry-group">
          <div className="resume-entry-header">
            <div className="editable-inline-group">
              <EditableText
                value={exp.role}
                onChange={(v) => updateExperience(exp.id, 'role', v)}
                placeholder="Cargo"
                inputClassName="editable-strong editable-inline"
              />
              <span className="editable-separator"> — </span>
              <EditableText
                value={exp.company}
                onChange={(v) => updateExperience(exp.id, 'company', v)}
                placeholder="Empresa"
                inputClassName="editable-inline"
              />
            </div>
            <EditablePeriod
              value={exp.period}
              onChange={(v) => updateExperience(exp.id, 'period', v)}
            />
          </div>
          <EditableList
            items={exp.items}
            onUpdateItem={(index, value) => updateExperienceItem(exp.id, index, value)}
            onAddItem={() => addExperienceItem(exp.id)}
            onRemoveItem={(index) => removeExperienceItem(exp.id, index)}
            placeholder="Descreva uma responsabilidade..."
          />
          {state.experiences.length > 1 && (
            <button
              type="button"
              onClick={() => removeExperience(exp.id)}
              className="editable-remove-section-btn"
              aria-label="Remover experiência"
            >
              <X size={14} />
              Remover experiência
            </button>
          )}
        </div>
      ))}
    </EditableSection>
  )
}

const MemoizedResumeExperience = memo(ResumeExperience)
export { MemoizedResumeExperience as ResumeExperience }
