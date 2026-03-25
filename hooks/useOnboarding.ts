'use client'

import { useState, useEffect, useCallback } from 'react'

const STORAGE_KEY = 'curriculum-generator-onboarding-done'

function useOnboarding() {
  const [showOnboarding, setShowOnboarding] = useState(false)

  useEffect(() => {
    const done = localStorage.getItem(STORAGE_KEY)
    if (!done) {
      setShowOnboarding(true)
    }
  }, [])

  const dismissOnboarding = useCallback(() => {
    setShowOnboarding(false)
    localStorage.setItem(STORAGE_KEY, 'true')
  }, [])

  return { showOnboarding, dismissOnboarding }
}

export { useOnboarding }
