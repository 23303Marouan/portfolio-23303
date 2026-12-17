import { type ButtonHTMLAttributes } from 'react'

type ButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'primary' | 'danger'
}

export default function Button(props: ButtonProps) {
  const { className, variant, ...buttonProps } = props
  const couleurs =
    variant === 'danger'
      ? 'bg-red-600 hover:bg-red-500'
      : 'bg-indigo-600 hover:bg-indigo-500'
  return (
    <button
      className={`rounded-xl px-4 py-2 text-sm font-semibold text-white transition ${couleurs} ${className ?? ''}`}
      {...buttonProps}
    />
  )
}
