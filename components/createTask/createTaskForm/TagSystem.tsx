'use client'
import { useState, KeyboardEvent, ChangeEvent } from 'react'
import { X, Hash } from 'lucide-react'
import { FormLabel } from './FormSection'

export const TagSystem = () => {
  const [tags, setTags] = useState<string[]>(['PROJECT', 'PLANNING'])
  const [tagInput, setTagInput] = useState('')

  const createTag = (value: string) => {
    const trimmed = value.trim().toUpperCase()
    if (trimmed && !tags.includes(trimmed) && tags.length < 5) {
      setTags([...tags, trimmed])
    }
    setTagInput('')
  }

  const handleInputChange = (e: ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value
    if (value.includes(' ')) {
      const parts = value.split(' ')
      const wordToTag = parts.find((p) => p.length > 0)
      if (wordToTag) createTag(wordToTag)
    } else {
      setTagInput(value)
    }
  }

  const handleKeyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      createTag(tagInput)
    } else if (e.key === 'Backspace' && !tagInput && tags.length > 0) {
      setTags(tags.slice(0, -1))
    }
  }

  return (
    <div>
      <FormLabel extra={`${tags.length}/5`}>Smart Tags</FormLabel>
      <div
        className="flex flex-wrap items-start gap-2 p-5 bg-white border-2 border-brand-border rounded-[28px] min-h-[120px] focus-within:border-brand-teal transition-all cursor-text shadow-sm"
        onClick={() => document.getElementById('tag-input')?.focus()}
      >
        {tags.map((tag) => (
          <div
            key={tag}
            className="flex items-center gap-2 bg-brand-teal text-brand-lime px-3 py-2 rounded-xl border border-brand-teal shadow-md shrink-0"
          >
            <Hash size={10} strokeWidth={3} />
            <span className="text-[10px] font-black uppercase italic truncate max-w-[100px]">
              {tag}
            </span>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                setTags(tags.filter((t) => t !== tag))
              }}
              className="hover:text-white transition-colors"
            >
              <X size={12} strokeWidth={3} />
            </button>
          </div>
        ))}
        {tags.length < 5 && (
          <input
            id="tag-input"
            type="text"
            value={tagInput}
            onKeyDown={handleKeyDown}
            onChange={handleInputChange}
            placeholder="New tag..."
            className="flex-grow min-w-[80px] bg-transparent border-none outline-none text-sm font-bold text-brand-text-primary mt-1 px-2"
          />
        )}
      </div>
    </div>
  )
}
