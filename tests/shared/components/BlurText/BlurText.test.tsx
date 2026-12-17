import { expect, it } from '@jest/globals'
import { act, render, screen } from '@testing-library/react'
import { visibility } from '../../../helpers/portfolio'
import BlurText from '../../../../src/shared/components/BlurText/BlurText'

it('Should reveal words in reading order and keep the paragraph visible after leaving the viewport', () => {
  const text = 'Vivo en Chile.'
  render(<BlurText>{text}</BlurText>)
  const paragraph = screen.getByRole('paragraph')
  expect(paragraph.textContent).toBe(text)
  expect(paragraph).toHaveAttribute('data-visible', 'false')
  act(() => visibility(0.8))
  expect(paragraph).toHaveAttribute('data-visible', 'true')
  const words = Array.from(paragraph.children)
  expect(words.map((word) => word.textContent)).toEqual(text.split(' '))
  expect(new Set(words.map((word) => word.getAttribute('style'))).size).toBe(words.length)
  act(() => visibility(0))
  expect(paragraph).toHaveAttribute('data-visible', 'true')
})
