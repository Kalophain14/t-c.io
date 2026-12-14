import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-dvh w-full min-w-0 flex-col bg-card">
      <Header />
      <main className="mx-auto w-full min-w-0 max-w-[1200px] flex-auto">{children}</main>
      <Footer />
    </div>
  )
}
