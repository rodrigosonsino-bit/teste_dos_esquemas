import { auth } from '@/lib/auth'
import Sidebar from '@/components/layout/sidebar'

export default async function AppLayout({ children }: { children: React.ReactNode }) {
  await auth() // garante sessão (middleware já protege, mas é bom checar)

  return (
    <div className="app-shell" style={{ display: 'flex', minHeight: '100vh' }}>
      <Sidebar />
      <main className="app-main" style={{
        marginLeft: 'var(--sidebar-width)',
        flex: 1,
        minHeight: '100vh',
        padding: '32px',
        maxWidth: '1200px',
      }}>
        {children}
      </main>
    </div>
  )
}
