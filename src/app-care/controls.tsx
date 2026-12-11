'use client'

import { useEffect, useId, useRef, type ReactNode } from 'react'
import { DSBadge, DSButton, DSCluster, DSHeading, DSKicker, DSStack, DSText } from '../core'

interface AppChoiceRowBase {
  title: string
  body: string
  badge?: string
  name?: string
  id?: string
}

export type AppChoiceRowProps = AppChoiceRowBase & (
  | { selected: boolean; onChange: (selected: boolean) => void; disabled?: boolean }
  | { selected?: boolean; onChange?: (selected: boolean) => void; disabled: true }
)

export function AppChoiceRow({ title, body, badge, selected = false, onChange, disabled = false, name, id }: AppChoiceRowProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  // Also protect JavaScript callers that omit the required enabled-state callback.
  const isDisabled = disabled || typeof onChange !== 'function'
  return (
    <label className={`app-choice ${selected ? 'is-selected' : ''} ${isDisabled ? 'is-disabled' : ''}`} htmlFor={fieldId}>
      <input className="app-choice-input" type="checkbox" id={fieldId} name={name} checked={selected} onChange={(event) => onChange?.(event.target.checked)} disabled={isDisabled} aria-labelledby={`${fieldId}-label`} aria-describedby={`${fieldId}-description`} />
      <span className="app-choice-copy">
        <strong id={`${fieldId}-label`}>{title}</strong>
        <span id={`${fieldId}-description`}>{body}</span>
      </span>
      {badge && <DSBadge tone={selected ? 'brand' : 'neutral'}>{badge}</DSBadge>}
    </label>
  )
}

interface AppDialogBase {
  eyebrow?: string
  title: string
  description: string
  cancelLabel?: string
  confirmLabel: string
  labelledBy?: string
  open: boolean
  onClose: () => void
  children?: ReactNode
  confirmDisabled?: boolean
  confirmLoading?: boolean
}

export type AppDialogProps = AppDialogBase & (
  | { confirmHref: string; onConfirm?: never }
  | { confirmHref?: never; onConfirm: () => void }
)

export function AppDialog({
  eyebrow,
  title,
  description,
  cancelLabel = 'Cancel',
  confirmLabel,
  confirmHref,
  labelledBy,
  open,
  onClose,
  onConfirm,
  children,
  confirmDisabled = false,
  confirmLoading = false,
}: AppDialogProps) {
  const generatedId = useId()
  const titleId = labelledBy ?? `${generatedId}-title`
  const descriptionId = `${titleId}-description`
  const dialogRef = useRef<HTMLDialogElement>(null)
  useEffect(() => {
    const dialog = dialogRef.current
    if (!dialog || !open) return
    const trigger = document.activeElement instanceof HTMLElement ? document.activeElement : null
    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    if (!dialog.open) dialog.showModal()
    dialog.querySelector<HTMLButtonElement>('[data-dialog-cancel]')?.focus()
    return () => {
      if (dialog.open) dialog.close()
      document.body.style.overflow = previousOverflow
      if (trigger?.isConnected) trigger.focus()
    }
  }, [open])
  return (
      <dialog ref={dialogRef} className="app-dialog" aria-labelledby={titleId} aria-describedby={descriptionId} onCancel={(event) => { event.preventDefault(); onClose() }} onKeyDown={(event) => {
        if (event.key !== 'Tab') return
        const dialog = event.currentTarget
        const focusable = Array.from(dialog.querySelectorAll<HTMLElement>('a[href], button, input, select, textarea, summary, [tabindex], [contenteditable="true"]')).filter((element) => (
          element.tabIndex >= 0 && !element.matches(':disabled, [aria-disabled="true"], [hidden]') && !element.closest('[inert]') && element.getClientRects().length > 0 && getComputedStyle(element).visibility !== 'hidden'
        ))
        const first = focusable[0]
        const last = focusable[focusable.length - 1]
        const active = document.activeElement
        if (!first) {
          event.preventDefault()
          return
        }
        if (event.shiftKey && (active === first || active === dialog || !dialog.contains(active))) {
          event.preventDefault()
          last.focus()
        } else if (!event.shiftKey && (active === last || active === dialog || !dialog.contains(active))) {
          event.preventDefault()
          first.focus()
        }
      }}>
        <DSStack>
          {eyebrow && <DSKicker>{eyebrow}</DSKicker>}
          <div id={titleId}><DSHeading level={3} size="task">{title}</DSHeading></div>
          <div id={descriptionId}><DSText>{description}</DSText></div>
          {children}
          <DSCluster>
            <DSButton variant="secondary" onClick={onClose} data-dialog-cancel autoFocus>{cancelLabel}</DSButton>
            {confirmHref !== undefined
              ? <DSButton href={confirmHref} onClick={onClose} disabled={confirmDisabled} loading={confirmLoading}>{confirmLabel}</DSButton>
              : <DSButton onClick={onConfirm} disabled={confirmDisabled} loading={confirmLoading}>{confirmLabel}</DSButton>}
          </DSCluster>
        </DSStack>
      </dialog>
  )
}
