'use client'

import { MousePointerClick, Download, RotateCcw } from 'lucide-react'

interface OnboardingModalProps {
  onDismiss: () => void
}

const STEPS = [
  {
    icon: MousePointerClick,
    title: 'Clique e edite',
    description: 'Cada campo do currículo é editável. Clique em qualquer texto para começar a digitar.',
  },
  {
    icon: Download,
    title: 'Gere o PDF',
    description: 'Quando terminar, clique em PDF para baixar seu currículo otimizado para sistemas de recrutamento (ATS).',
  },
  {
    icon: RotateCcw,
    title: 'Salva automaticamente',
    description: 'Seu progresso é salvo no navegador. Use o botão Limpar para recomeçar do zero.',
  },
]

function OnboardingModal({ onDismiss }: OnboardingModalProps) {
  return (
    <div className="onboarding-overlay" onClick={onDismiss}>
      <div className="onboarding-modal" onClick={(e) => e.stopPropagation()}>
        <h2 className="onboarding-title">Bem-vindo ao Gerador de Currículo</h2>
        <div className="onboarding-steps">
          {STEPS.map((step) => {
            const Icon = step.icon
            return (
              <div key={step.title} className="onboarding-step">
                <div className="onboarding-icon">
                  <Icon size={20} />
                </div>
                <div>
                  <strong>{step.title}</strong>
                  <p>{step.description}</p>
                </div>
              </div>
            )
          })}
        </div>
        <button
          type="button"
          onClick={onDismiss}
          className="onboarding-btn"
        >
          Começar
        </button>
      </div>
    </div>
  )
}

export { OnboardingModal }
