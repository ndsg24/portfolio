import { Fragment, useRef } from 'react'
import { useInView } from 'framer-motion'
import './BlurText.css'

// Word reveal adapted from David Haz's React Bits BlurText (public/react-bits-LICENSE.txt).
export default function BlurText({ children, className = '' }: { children: string; className?: string }) {
  const paragraph = useRef<HTMLParagraphElement>(null)
  const visible = useInView(paragraph, { once: true, amount: 0.35 })
  const words = children.split(' ')

  return (
    <p ref={paragraph} className={'blur-text ' + className} data-visible={visible}>
      {words.map((word, index) => (
        <Fragment key={index}>
          {index > 0 && ' '}
          <span
            style={{ animationDelay: `calc(var(--blur-delay, 0ms) + ${(index * 520) / words.length}ms)` }}
          >
            {word}
          </span>
        </Fragment>
      ))}
    </p>
  )
}
