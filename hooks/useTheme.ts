'use client'

import { useState, useEffect, useCallback } from 'react'

function useTheme() {
  const [dark, setDark] = useState(false)

  useEffect(() => {
    const stored = localStorage.getItem('curriculum-generator-theme')
    if (stored === 'dark') {
      setDark(true)
    } else if (stored === null) {
      setDark(window.matchMedia('(prefers-color-scheme: dark)').matches)
    }
  }, [])

  useEffect(() => {
    const root = document.documentElement
    if (dark) {
      root.classList.add('dark')
    } else {
      root.classList.remove('dark')
    }
    localStorage.setItem('curriculum-generator-theme', dark ? 'dark' : 'light')
  }, [dark])

  const toggleTheme = useCallback(() => {
    setDark((prev) => !prev)
  }, [])

  return { dark, toggleTheme }
}

export { useTheme }
