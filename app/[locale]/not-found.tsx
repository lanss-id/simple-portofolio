import { SakugaButton } from '@/components/sakuga/SakugaButton'

export default function NotFound() {
  return (
    <main id="main" className="shell page-intro">
      <p className="eyebrow">404</p>
      <h1>
        Halaman tidak ditemukan
        <br />
        Page not found
      </h1>
      <SakugaButton href="/id">Kembali ke Lanss / Back to Lanss</SakugaButton>
    </main>
  )
}
