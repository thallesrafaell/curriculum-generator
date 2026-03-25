'use client'

import { ResumeHeader } from '@/components/resume/ResumeHeader'
import { ResumeAbout } from '@/components/resume/ResumeAbout'
import { ResumeExperience } from '@/components/resume/ResumeExperience'
import { ResumeEducation } from '@/components/resume/ResumeEducation'
import { ResumeSkills } from '@/components/resume/ResumeSkills'
import { ResumeProjects } from '@/components/resume/ResumeProjects'
import { ResumeProvider } from '@/hooks/useResume'

function ResumeContainer() {
  return (
    <ResumeProvider>
      <main className="resume-bg">
        <div className="resume-page">
          <ResumeHeader />
          <div className="resume-body">
            <ResumeAbout />
            <ResumeExperience />
            <ResumeEducation />
            <ResumeSkills />
            <ResumeProjects />
          </div>
        </div>
      </main>
    </ResumeProvider>
  )
}

export { ResumeContainer }
