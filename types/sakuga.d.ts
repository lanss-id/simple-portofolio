import type { DetailedHTMLProps, HTMLAttributes } from 'react'

type El = DetailedHTMLProps<HTMLAttributes<HTMLElement>, HTMLElement>
declare module 'react' {
  namespace JSX {
    interface IntrinsicElements {
      'sakuga-button': El & { variant?: 'secondary'; type?: string; disabled?: boolean }
      'sakuga-toast': El & { message?: string; duration?: number }
      'sakuga-tabs': El & { label?: string; selected?: number }
    }
  }
        }
