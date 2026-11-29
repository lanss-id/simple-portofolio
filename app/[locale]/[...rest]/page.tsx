import { notFound } from 'next/navigation'

// Unknown paths under a locale render the themed locale 404.
export default function CatchAll() {
  notFound()
}
