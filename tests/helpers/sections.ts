import { jest } from '@jest/globals'
export function section(id: string, top = 0, height = innerHeight) {
  const element = Object.assign(document.createElement('section'), {
    scrollIntoView: jest.fn(),
    scrollTo: jest.fn(),
  })
  element.id = id
  element.getBoundingClientRect = () => new DOMRect(0, top, innerWidth, height)
  document.body.append(element)
  return element
}
export function scrollable(node: HTMLElement, scrollTop: number) {
  Object.defineProperties(node, { scrollHeight: { value: 1000 }, clientHeight: { value: 200 } })
  node.scrollTop = scrollTop
  node.style.overflowY = 'auto'
}
