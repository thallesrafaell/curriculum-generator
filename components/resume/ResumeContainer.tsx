'use client'

import { ResumeHeader } from '@/components/resume/ResumeHeader'
import { ResumeAbout } from '@/components/resume/ResumeAbout'
import { ResumeExperience } from '@/components/resume/ResumeExperience'
import { ResumeEducation } from '@/components/resume/ResumeEducation'
import { ResumeSkills } from '@/components/resume/ResumeSkills'
import { ResumeProjects } from '@/components/resume/ResumeProjects'
import { OnboardingModal } from '@/components/ui/OnboardingModal'
import { ResumeProvider } from '@/hooks/useResume'
import { useOnboarding } from '@/hooks/useOnboarding'

function ResumeContent() {
  const { showOnboarding, dismissOnboarding } = useOnboarding()

  return (
    <>
      {showOnboarding && <OnboardingModal onDismiss={dismissOnboarding} />}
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
    </>
  )
}

function ResumeContainer() {
  return (
    <ResumeProvider>
      <ResumeContent />
    </ResumeProvider>
  )
}

export { ResumeContainer }
