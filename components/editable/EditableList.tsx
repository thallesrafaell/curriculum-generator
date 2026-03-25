'use client'

import { Plus, X } from 'lucide-react'

interface EditableListProps {
  items: string[]
  onUpdateItem: (index: number, value: string) => void
  onAddItem: () => void
  onRemoveItem: (index: number) => void
  placeholder?: string
}

function EditableList({ items, onUpdateItem, onAddItem, onRemoveItem, placeholder = 'Novo item...' }: EditableListProps) {
  return (
    <ul className="resume-list">
      {items.map((item, index) => (
        <li key={index} className="editable-list-item">
          <input
            type="text"
            defaultValue={item}
            onChange={(e) => onUpdateItem(index, e.target.value)}
            placeholder={placeholder}
            className="editable-field editable-list-input"
          />
          {items.length > 1 && (
            <button
              type="button"
              onClick={() => onRemoveItem(index)}
              className="editable-remove-btn"
              aria-label="Remover item"
            >
              <X size={12} />
            </button>
          )}
        </li>
      ))}
      <li>
        <button
          type="button"
          onClick={onAddItem}
          className="editable-add-btn"
        >
          <Plus size={12} />
          Adicionar item
        </button>
      </li>
    </ul>
  )
}

export { EditableList }
