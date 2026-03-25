'use client'

import { useState, useEffect } from 'react'
import { dateMask } from '@/services/validationService'

interface EditablePeriodProps {
  value: string
  onChange: (value: string) => void
}

function parsePeriod(value: string): { start: string; end: string; present: boolean } {
  if (!value || !value.includes(' - ')) {
    return { start: value || '', end: '', present: false }
  }

  const [start = '', end = ''] = value.split(' - ')
  const isPresent = end.toLowerCase() === 'presente'

  return { start: start.trim(), end: isPresent ? '' : end.trim(), present: isPresent }
}

function buildPeriod(start: string, end: string, present: boolean): string {
  if (!start) return ''
  if (present) return `${start} - Presente`
  if (!end) return start
  return `${start} - ${end}`
}

function EditablePeriod({ value, onChange }: EditablePeriodProps) {
  const parsed = parsePeriod(value)
  const [start, setStart] = useState(parsed.start)
  const [end, setEnd] = useState(parsed.end)
  const [present, setPresent] = useState(parsed.present)

  useEffect(() => {
    const newPeriod = buildPeriod(start, end, present)
    if (newPeriod !== value) {
      onChange(newPeriod)
    }
  }, [start, end, present])

  return (
    <div className="editable-period-group">
      <input
        type="text"
        value={start}
        onChange={(e) => setStart(dateMask(e.target.value))}
        placeholder="MM/AAAA"
        className="editable-field editable-period editable-period-input"
        maxLength={7}
      />
      <span className="editable-separator"> - </span>
      {present ? (
        <span className="editable-period-present">Presente</span>
      ) : (
        <input
          type="text"
          value={end}
          onChange={(e) => setEnd(dateMask(e.target.value))}
          placeholder="MM/AAAA"
          className="editable-field editable-period editable-period-input"
          maxLength={7}
        />
      )}
      <label className="editable-period-checkbox">
        <input
          type="checkbox"
          checked={present}
          onChange={(e) => setPresent(e.target.checked)}
        />
        Presente
      </label>
    </div>
  )
}

export { EditablePeriod }
