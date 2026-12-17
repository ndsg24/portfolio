import { Children, useRef, type ReactNode } from 'react'
import { useInView } from 'framer-motion'
import './BlurText.css'

// Word reveal adapted from David Haz's React Bits BlurText (public/react-bits-LICENSE.txt).
export default function BlurText({ children, className = '' }: { children: ReactNode; className?: string }) {
  const paragraph = useRef<HTMLParagraphElement>(null)
  const visible = useInView(paragraph, { once: true, amount: 0.35 })
  // Keep a marked phrase together, including its background, as the surrounding words come into focus.
  const pieces = Children.toArray(children).flatMap((part) =>
    typeof part === 'string' ? part.split(/(\s+)/).filter(Boolean) : part,
  )

  return (
    <p ref={paragraph} className={'blur-text ' + className} data-visible={visible}>
      {pieces.map((piece, index) =>
        typeof piece === 'string' && !piece.trim() ? (
          piece
        ) : (
          <span
            key={index}
            style={{ animationDelay: `calc(var(--blur-delay, 0ms) + ${(index * 520) / pieces.length}ms)` }}
          >
            {piece}
          </span>
        ),
      )}
    </p>
  )
}
