import { type InputHTMLAttributes } from 'react'

type InputProps = InputHTMLAttributes<HTMLInputElement> & {
  label: string
  inputClassName?: string
}

export default function Field(props: InputProps) {
  const { className, label, inputClassName, ...inputProps } = props
  return (
    <label className={`flex flex-col gap-2 font-medium ${className ?? ''}`}>
      {label}
      <input
        className={`rounded-xl border border-slate-300 bg-white/80 px-3 py-2 font-normal outline-none focus:border-indigo-500 focus:ring-2 focus:ring-indigo-500/30 dark:border-white/15 dark:bg-white/5 ${inputClassName ?? ''}`}
        {...inputProps}
      />
    </label>
  )
}
