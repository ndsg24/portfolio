import { beforeAll, expect, it, jest } from '@jest/globals'
import { fireEvent, screen, within } from '@testing-library/react'
import { copy, mount } from '../../helpers/portfolio'
import { section } from '../../helpers/sections'
import CaseDialog from '../../../src/features/projects/CaseDialog'
import { projects } from '../../../src/features/projects/catalog'
import { useProjectCase } from '../../../src/features/projects/useProjectCase'

// jsdom does not implement the native dialog methods. Playwright covers the top layer and focus trap.
beforeAll(() => {
  HTMLDialogElement.prototype.showModal = function () {
    this.open = true
  }
  HTMLDialogElement.prototype.close = function () {
    this.open = false
  }
})

function openCase() {
  const close = jest.fn()
  mount(<CaseDialog project={projects[0]} close={close} />)
  const dialog = screen.getByRole('dialog')
  const button = (name: string) => within(dialog).getByRole('button', { name })
  return { close, dialog, button }
}

it('Should wrap around the case, preserve keyboard shortcuts and restore focus after zoom', () => {
  const { close, dialog, button } = openCase()
  const { cases } = copy
  expect(button(cases.close)).toHaveFocus()
  fireEvent.click(button(cases.previousPanel))
  expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(
    copy.caseDetails.legado.steps,
  )
  fireEvent.click(button(cases.nextPanel))
  fireEvent.keyDown(dialog, { key: 'ArrowLeft', altKey: true })
  expect(button(cases.overview)).toHaveAttribute('aria-pressed', 'true')
  fireEvent.keyDown(dialog, { key: 'ArrowRight' })
  expect(screen.getByText(cases.legado[0])).toBeVisible()
  fireEvent.click(button(cases.decision))
  const phone = dialog.querySelector('.case-phone')
  expect(phone).toHaveAttribute('srcset')
  fireEvent.click(button(cases.expand))
  expect(phone).not.toHaveAttribute('srcset')
  expect(button(cases.mobile)).toHaveAttribute('aria-pressed', 'true')
  fireEvent.keyDown(dialog, { key: 'ArrowLeft' })
  expect(button(cases.desktop)).toHaveAttribute('aria-pressed', 'true')
  fireEvent.click(button(cases.mobile))
  fireEvent(dialog, new Event('cancel', { cancelable: true }))
  expect(close).not.toHaveBeenCalled()
  expect(phone).toHaveAttribute('srcset')
  expect(button(cases.expand)).toHaveFocus()
  expect(button(cases.decision)).toHaveAttribute('aria-pressed', 'true')
  fireEvent(dialog, new Event('cancel', { cancelable: true }))
  expect(close).toHaveBeenCalledTimes(1)
})

it('Should distinguish a horizontal swipe from a tap, vertical movement or pinch', () => {
  const { button } = openCase()
  const { cases } = copy
  const zoom = button(cases.expand)
  const origin = { clientX: 180, clientY: 180 }
  const swipe = (x: number, y: number, touches = [origin]) => {
    fireEvent.touchStart(zoom, { touches })
    fireEvent.touchEnd(zoom, { changedTouches: [{ clientX: x, clientY: y }] })
  }
  swipe(60, 180, [origin, origin])
  swipe(100, 20)
  expect(button(cases.overview)).toHaveAttribute('aria-pressed', 'true')
  swipe(70, 175)
  fireEvent.click(zoom, { detail: 1 })
  expect(button(cases.challenge)).toHaveAttribute('aria-pressed', 'true')
  expect(zoom).toHaveAccessibleName(cases.expand)
  swipe(270, 180)
  fireEvent.pointerDown(zoom)
  fireEvent.click(zoom, { detail: 1 })
  expect(button(cases.desktop)).toHaveAttribute('aria-pressed', 'true')
  fireEvent.keyDown(zoom, { key: 'ArrowRight' })
  expect(button(cases.mobile)).toHaveAttribute('aria-pressed', 'true')
  fireEvent.click(zoom)
  expect(button(cases.overview)).toHaveAttribute('aria-pressed', 'true')
})

function CaseLinks() {
  const { project, follow, close } = useProjectCase('en')
  return (
    <div onClick={follow}>
      <a href="/en/projects/legado/">Open</a>
      <a href="/en/projects/conceoutlet/">Next</a>
      <a href="#contact">Contact</a>
      {project && <button onClick={close}>{project.name}</button>}
    </div>
  )
}

it('Should reuse one history entry and return to the original link on Back', () => {
  history.replaceState(null, '', '/en/#services')
  const services = section('services')
  const back = jest.spyOn(history, 'back').mockImplementation(() => undefined)
  const { container } = mount(<CaseLinks />, '#services')
  const link = screen.getByText('Open')
  services.append(container)
  fireEvent.click(link)
  const length = history.length
  fireEvent.click(screen.getByText('Next'))
  expect(location.pathname).toBe('/en/projects/conceoutlet/')
  expect(history.length).toBe(length)
  fireEvent.click(screen.getByText('ConceOutlet'))
  expect(back).toHaveBeenCalledTimes(1)
  history.replaceState(null, '', '/en/#services')
  fireEvent.popState(window)
  expect(link).toHaveFocus()
  expect(services.scrollIntoView.mock.calls).toHaveLength(1)
  history.replaceState('portfolio-case', '', '/en/projects/conceoutlet/')
  fireEvent.popState(window)
  expect(screen.getByText('ConceOutlet')).toBeVisible()
  fireEvent.click(screen.getByText('Contact'))
  expect(location.hash).toBe('#contact')
  expect(screen.queryByText('ConceOutlet')).toBeNull()
})

it('Should return direct visitors to projects when closing a case', () => {
  const gallery = section('projects')
  gallery.tabIndex = -1
  history.replaceState(null, '', '/en/projects/legado/')
  mount(<CaseLinks />)
  expect(gallery.scrollIntoView.mock.calls).toHaveLength(1)
  fireEvent.click(screen.getByText('Legado Banquetería'))
  expect(location.hash).toBe('#projects')
  expect(gallery).toHaveFocus()
})
