import React from 'react'
import { Link } from 'react-router-dom'
import { Sparkles } from 'lucide-react'

interface AskFABProps {
  /** Optional pre-filled message to pass into the assistant via URL param */
  context?: string
  /** Label override — default "Ask Branch" */
  label?: string
  /** Hide on pages where the assistant is already the full screen */
  hidden?: boolean
}

/**
 * Floating Action Button — "Ask Branch" assistant shortcut.
 * Place inside any page that is NOT the /assistant page itself.
 * Uses the .ask-fab CSS class already in global.css.
 */
export function AskFAB({ label = 'Ask Branch', hidden = false }: AskFABProps) {
  if (hidden) return null
  return (
    <Link
      to="/assistant"
      className="ask-fab"
      aria-label="Open Ask Branch assistant"
    >
      <Sparkles size={16} />
      <span>{label}</span>
    </Link>
  )
}
