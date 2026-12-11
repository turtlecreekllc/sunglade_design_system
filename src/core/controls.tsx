'use client'

import { useId, type ComponentPropsWithRef, type ReactNode } from 'react'

type DSButtonCommon = {
  children: ReactNode
  variant?: 'primary' | 'secondary' | 'dark' | 'quiet'
  loading?: boolean
  loadingLabel?: string
  disabled?: boolean
}
export type DSButtonProps = DSButtonCommon & (
  | ({ href: string } & Omit<ComponentPropsWithRef<'a'>, 'children'>)
  | ({ href?: never } & Omit<ComponentPropsWithRef<'button'>, 'children'>)
)
export function DSButton({ href, children, variant = 'primary', loading = false, loadingLabel, disabled = false, className = '', ...props }: DSButtonProps) {
  const classes = `ds-button ds-button-${variant} ${className}`
  const content = loading ? (loadingLabel ?? children) : children
  const inactive = disabled || loading
  if (href !== undefined) {
    const linkProps = props as ComponentPropsWithRef<'a'>
    return (
      <a
        {...linkProps}
        className={classes}
        href={inactive ? undefined : href}
        role={inactive ? (linkProps.role ?? 'link') : linkProps.role}
        aria-disabled={inactive || undefined}
        aria-busy={loading || undefined}
        tabIndex={inactive ? -1 : linkProps.tabIndex}
        onClick={(event) => {
          if (inactive) { event.preventDefault(); event.stopPropagation() }
          else linkProps.onClick?.(event)
        }}
        onAuxClick={(event) => {
          if (inactive) { event.preventDefault(); event.stopPropagation() }
          else linkProps.onAuxClick?.(event)
        }}
        onKeyDown={(event) => {
          if (inactive) {
            if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); event.stopPropagation() }
          } else linkProps.onKeyDown?.(event)
        }}
      >{content}</a>
    )
  }
  const buttonProps = props as ComponentPropsWithRef<'button'>
  return <button {...buttonProps} type={buttonProps.type ?? 'button'} className={classes} disabled={inactive} aria-busy={loading || undefined}>{content}</button>
}
type FieldCopy = { label: string; hint?: string; error?: string }
export type DSFieldProps = FieldCopy & ComponentPropsWithRef<'input'>
export function DSField({ label, hint, error, id, type = 'text', className = '', ...props }: DSFieldProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const describedBy = [props['aria-describedby'], hint && `${fieldId}-hint`, error && `${fieldId}-error`].filter(Boolean).join(' ') || undefined
  return <div className="ds-field"><label id={`${fieldId}-label`} htmlFor={fieldId}>{label}</label><input {...props} className={`ds-field-control ${className}`} id={fieldId} type={type} aria-labelledby={props['aria-labelledby'] ?? `${fieldId}-label`} aria-invalid={error ? true : props['aria-invalid']} aria-describedby={describedBy}/>{hint && <span className="ds-field-hint" id={`${fieldId}-hint`}>{hint}</span>}{error && <span className="ds-field-error" id={`${fieldId}-error`}>{error}</span>}</div>
}
export type DSTextareaProps = FieldCopy & ComponentPropsWithRef<'textarea'>
export function DSTextarea({ label, hint, error, id, className = '', ...props }: DSTextareaProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const describedBy = [props['aria-describedby'], hint && `${fieldId}-hint`, error && `${fieldId}-error`].filter(Boolean).join(' ') || undefined
  return <div className="ds-field"><label id={`${fieldId}-label`} htmlFor={fieldId}>{label}</label><textarea {...props} className={`ds-field-control ds-textarea ${className}`} id={fieldId} aria-labelledby={props['aria-labelledby'] ?? `${fieldId}-label`} aria-invalid={error ? true : props['aria-invalid']} aria-describedby={describedBy}/>{hint && <span className="ds-field-hint" id={`${fieldId}-hint`}>{hint}</span>}{error && <span className="ds-field-error" id={`${fieldId}-error`}>{error}</span>}</div>
}
export type DSSelectProps = FieldCopy & ComponentPropsWithRef<'select'>
export function DSSelect({ label, hint, error, id, className = '', children, ...props }: DSSelectProps) {
  const generatedId = useId()
  const fieldId = id ?? generatedId
  const describedBy = [props['aria-describedby'], hint && `${fieldId}-hint`, error && `${fieldId}-error`].filter(Boolean).join(' ') || undefined
  return <div className="ds-field"><label id={`${fieldId}-label`} htmlFor={fieldId}>{label}</label><select {...props} className={`ds-field-control ${className}`} id={fieldId} aria-labelledby={props['aria-labelledby'] ?? `${fieldId}-label`} aria-invalid={error ? true : props['aria-invalid']} aria-describedby={describedBy}>{children}</select>{hint && <span className="ds-field-hint" id={`${fieldId}-hint`}>{hint}</span>}{error && <span className="ds-field-error" id={`${fieldId}-error`}>{error}</span>}</div>
}
