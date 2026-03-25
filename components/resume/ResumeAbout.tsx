'use client'

import { memo } from 'react'
import { EditableText } from '@/components/editable/EditableText'
import { useResume, useResumeActions } from '@/hooks/useResume'
import { EditableSection } from '@/components/editable/EditableSection'

function ResumeAbout() {
  const { state } = useResume()
  const { updateAbout } = useResumeActions()

  return (
    <EditableSection title="Sobre mim">
      <EditableText
        value={state.about}
        onChange={updateAbout}
        placeholder="Escreva sobre você..."
        multiline
        inputClassName="editable-about"
      />
    </EditableSection>
  )
}

const MemoizedResumeAbout = memo(ResumeAbout)
export { MemoizedResumeAbout as ResumeAbout }
