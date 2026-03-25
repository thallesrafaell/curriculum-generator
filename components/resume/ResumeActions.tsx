'use client'

import { Download, RotateCcw, Sun, Moon } from 'lucide-react'
import { useDownloadPdf } from '@/hooks/useDownloadPdf'
import { useResumeActions } from '@/hooks/useResume'
import { useTheme } from '@/hooks/useTheme'

function ResumeActions() {
  const { downloadPdf, generating } = useDownloadPdf()
  const { resetResume } = useResumeActions()
  const { dark, toggleTheme } = useTheme()

  return (
    <div className="resume-toggle">
      <button
        onClick={toggleTheme}
        className="resume-theme-btn"
        title={dark ? 'Modo claro' : 'Modo escuro'}
        aria-label={dark ? 'Ativar modo claro' : 'Ativar modo escuro'}
      >
        {dark ? <Sun size={14} /> : <Moon size={14} />}
      </button>
      <button
        onClick={downloadPdf}
        disabled={generating}
        className="resume-action-btn"
        title="Download PDF"
        aria-label="Download currículo em PDF"
      >
        <Download size={14} />
        {generating ? 'Gerando...' : 'PDF'}
      </button>
      <button
        onClick={resetResume}
        className="resume-action-btn resume-action-btn-secondary"
        title="Limpar currículo"
        aria-label="Limpar todos os campos"
      >
        <RotateCcw size={14} />
        Limpar
      </button>
    </div>
  )
}

export { ResumeActions }
