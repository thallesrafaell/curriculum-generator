'use client'

import { memo } from 'react'
import { X } from 'lucide-react'
import { EditableText } from '@/components/editable/EditableText'
import { EditableSection } from '@/components/editable/EditableSection'
import { useResume, useResumeActions } from '@/hooks/useResume'

function ResumeEducation() {
  const { state } = useResume()
  const { addEducation, updateEducation, removeEducation } = useResumeActions()

  return (
    <EditableSection
      title="Formação"
      onAdd={addEducation}
      addLabel="Adicionar formação"
    >
      {state.education.map((edu) => (
        <div key={edu.id} className="resume-entry editable-entry-group">
          <div>
            <EditableText
              value={edu.course}
              onChange={(v) => updateEducation(edu.id, 'course', v)}
              placeholder="Curso"
              inputClassName="editable-strong"
            />
            <span className="editable-inline-group">
              <EditableText
                value={edu.institution}
                onChange={(v) => updateEducation(edu.id, 'institution', v)}
                placeholder="Instituição"
                inputClassName="editable-inline"
              />
              <span className="editable-separator">, </span>
              <EditableText
                value={edu.location}
                onChange={(v) => updateEducation(edu.id, 'location', v)}
                placeholder="Cidade"
                inputClassName="editable-inline"
              />
              <span className="editable-separator"> — </span>
              <span className="editable-static-label">Concluído em </span>
              <EditableText
                value={edu.period}
                onChange={(v) => updateEducation(edu.id, 'period', v)}
                placeholder="2025"
                inputClassName="editable-inline editable-text"
              />
            </span>
          </div>
          {state.education.length > 1 && (
            <button
              type="button"
              onClick={() => removeEducation(edu.id)}
              className="editable-remove-section-btn"
              aria-label="Remover formação"
            >
              <X size={14} />
              Remover formação
            </button>
          )}
        </div>
      ))}
    </EditableSection>
  )
}

const MemoizedResumeEducation = memo(ResumeEducation)
export { MemoizedResumeEducation as ResumeEducation }
