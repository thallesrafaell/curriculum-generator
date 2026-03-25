'use client'

import { useState, useCallback } from 'react'
import { useResume } from '@/hooks/useResume'
import type { ResumeData } from '@/types/resume'

async function generatePdfBlob(data: ResumeData): Promise<Blob> {
  const { pdf } = await import('@react-pdf/renderer')
  const { ResumePDF } = await import('@/services/pdfService')
  const React = await import('react')

  const element = React.createElement(ResumePDF, { data })

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return pdf(element as any).toBlob()
}

interface UseDownloadPdfReturn {
  downloadPdf: () => Promise<void>
  generating: boolean
}

function useDownloadPdf(): UseDownloadPdfReturn {
  const { state } = useResume()
  const [generating, setGenerating] = useState(false)

  const downloadPdf = useCallback(async () => {
    setGenerating(true)

    try {
      const blob = await generatePdfBlob(state)

      const url = URL.createObjectURL(blob)
      const link = document.createElement('a')
      link.href = url

      const fileName = state.header.name
        .normalize('NFD')
        .replace(/[\u0300-\u036f]/g, '')
        .replace(/\s+/g, '-')

      link.download = `${fileName}-Curriculo.pdf`
      link.click()
      URL.revokeObjectURL(url)
    } catch (error) {
      console.error('Erro ao gerar PDF:', error)
    } finally {
      setGenerating(false)
    }
  }, [state])

  return { downloadPdf, generating }
}

export { useDownloadPdf }
