import { Sidebar } from '@/components/layout/Sidebar'

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div style={{ height: '100vh', display: 'flex' }}>
      <div style={{
        width: '288px',
        position: 'fixed',
        top: 0,
        bottom: 0,
        left: 0,
        zIndex: 50
      }}>
        <Sidebar />
      </div>
      <main style={{
        marginLeft: '288px',
        flex: 1,
        overflowY: 'auto',
        width: 'calc(100% - 288px)'
      }}>
        <div style={{ height: '100%' }}>{children}</div>
      </main>
    </div>
  )
}
