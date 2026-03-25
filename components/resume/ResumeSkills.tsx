'use client'

import { memo } from 'react'
import { X } from 'lucide-react'
import { EditableText } from '@/components/editable/EditableText'
import { EditableSection } from '@/components/editable/EditableSection'
import { useResume, useResumeActions } from '@/hooks/useResume'

function ResumeSkills() {
  const { state } = useResume()
  const { updateSkill, addSkill, removeSkill } = useResumeActions()

  return (
    <EditableSection
      title="Habilidades Técnicas"
      onAdd={addSkill}
      addLabel="Adicionar categoria"
    >
      <div className="resume-text">
        {state.skills.map((skill) => (
          <div key={skill.id} className="editable-skill-row">
            <div className="editable-inline-group">
              <EditableText
                value={skill.category}
                onChange={(v) => updateSkill(skill.id, 'category', v)}
                placeholder="Categoria"
                inputClassName="editable-strong editable-skill-category editable-inline"
              />
              <span className="editable-separator">: </span>
              <EditableText
                value={skill.items}
                onChange={(v) => updateSkill(skill.id, 'items', v)}
                placeholder="Tecnologias"
                inputClassName="editable-skill-items editable-inline"
              />
            </div>
            {state.skills.length > 1 && (
              <button
                type="button"
                onClick={() => removeSkill(skill.id)}
                className="editable-remove-btn"
                aria-label="Remover categoria"
              >
                <X size={12} />
              </button>
            )}
          </div>
        ))}
      </div>
    </EditableSection>
  )
}

const MemoizedResumeSkills = memo(ResumeSkills)
export { MemoizedResumeSkills as ResumeSkills }
