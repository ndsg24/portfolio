import { useLayoutEffect, useRef } from 'react'
import { usePortfolio } from '../../app/providers/usePortfolio'
import Header from '../navigation/Header'
import type { Project } from './catalog'
import ProjectCase from './ProjectCase'
import './CaseDialog.css'

export default function CaseDialog({ project, close }: { project: Project; close: () => void }) {
  const { currentLanguage } = usePortfolio()
  const dialog = useRef<HTMLDialogElement>(null)
  const scroll = useRef<HTMLDivElement>(null)
  useLayoutEffect(() => {
    const element = dialog.current
    element?.showModal()
    return () => element?.close()
  }, [])
  useLayoutEffect(() => {
    scroll.current?.scrollTo({ top: 0, behavior: 'instant' })
    dialog.current?.querySelector<HTMLButtonElement>('.case-close')?.focus({ preventScroll: true })
  }, [project])
  return (
    <dialog
      className="case-dialog"
      ref={dialog}
      aria-labelledby="case-title"
      onCancel={(event) => {
        event.preventDefault()
        close()
      }}
    >
      <Header onCloseCase={close} />
      <div className="case-scroll" tabIndex={0} ref={scroll}>
        <ProjectCase key={project.id} language={currentLanguage} project={project} overlay />
      </div>
    </dialog>
  )
}
