'use client'

import { memo } from 'react'
import { X } from 'lucide-react'
import { EditableText } from '@/components/editable/EditableText'
import { EditableSection } from '@/components/editable/EditableSection'
import { useResume, useResumeActions } from '@/hooks/useResume'

function ResumeProjects() {
  const { state } = useResume()
  const { addProject, updateProject, removeProject } = useResumeActions()

  return (
    <EditableSection
      title="Projetos"
      onAdd={addProject}
      addLabel="Adicionar projeto"
    >
      {state.projects.map((project) => (
        <div key={project.id} className="resume-entry editable-entry-group">
          <div className="resume-project-content">
            <div>
              <div className="editable-inline-group">
                <EditableText
                  value={project.name}
                  onChange={(v) => updateProject(project.id, 'name', v)}
                  placeholder="Nome do projeto"
                  inputClassName="editable-strong editable-inline"
                />
                <span className="resume-techs">
                  {' | '}
                  <EditableText
                    value={project.technologies}
                    onChange={(v) => updateProject(project.id, 'technologies', v)}
                    placeholder="Tecnologias"
                    inputClassName="editable-techs editable-inline"
                  />
                </span>
              </div>
              <EditableText
                value={project.description}
                onChange={(v) => updateProject(project.id, 'description', v)}
                placeholder="Descrição do projeto"
                multiline
                inputClassName="editable-text"
              />
              <div className="editable-inline-group editable-project-links">
                <EditableText
                  value={project.link ?? ''}
                  onChange={(v) => updateProject(project.id, 'link', v)}
                  placeholder="URL do projeto (opcional)"
                  inputClassName="editable-link"
                />
                <EditableText
                  value={project.repo ?? ''}
                  onChange={(v) => updateProject(project.id, 'repo', v)}
                  placeholder="URL do repositório (opcional)"
                  inputClassName="editable-link"
                />
              </div>
            </div>
          </div>
          {state.projects.length > 1 && (
            <button
              type="button"
              onClick={() => removeProject(project.id)}
              className="editable-remove-section-btn"
              aria-label="Remover projeto"
            >
              <X size={14} />
              Remover projeto
            </button>
          )}
        </div>
      ))}
    </EditableSection>
  )
}

const MemoizedResumeProjects = memo(ResumeProjects)
export { MemoizedResumeProjects as ResumeProjects }
