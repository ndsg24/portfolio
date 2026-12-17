import { expect, it } from '@jest/globals'
import { fireEvent, render, screen } from '@testing-library/react'
import HeroIntro from '../../../src/features/hero/HeroIntro'

it('Should track the pointer relative to the heading and reset on exit', () => {
  render(
    <HeroIntro
      title="Daniel Silva"
      statement="Build <focus>software</focus>"
      work="Work"
      years="7+ years"
      latest="Latest role"
      contact="Contact"
    />,
  )
  const title = screen.getByRole('heading')
  title.getBoundingClientRect = () => new DOMRect(40, 20, 300, 100)
  const move = (pointerType: string) => {
    const event = new MouseEvent('pointermove', { bubbles: true, clientX: 140, clientY: 60 })
    fireEvent(title, Object.assign(event, { pointerType }))
  }
  move('touch')
  expect(title.style.getPropertyValue('--pointer-x')).toBe('')
  move('mouse')
  expect(title.style.getPropertyValue('--pointer-x')).toBe('100px')
  expect(title.style.getPropertyValue('--pointer-y')).toBe('40px')
  fireEvent.pointerLeave(title)
  expect(title.style.getPropertyValue('--pointer-x')).toBe('')
  expect(title.style.getPropertyValue('--pointer-y')).toBe('')
  expect(screen.getByText('software').tagName).toBe('MARK')
})
