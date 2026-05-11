'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  LayoutDashboard,
  Kanban,
  Table,
  Calendar,
  FileText,
  BarChart3,
} from 'lucide-react'

const routes = [
  {
    label: '看板',
    icon: Kanban,
    href: '/kanban',
  },
  {
    label: '表格',
    icon: Table,
    href: '/table',
  },
  {
    label: '简历',
    icon: FileText,
    href: '/resumes',
  },
  {
    label: '日历',
    icon: Calendar,
    href: '/calendar',
  },
  {
    label: '数据',
    icon: BarChart3,
    href: '/analytics',
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <div style={{
      backgroundColor: '#18181b',
      color: 'white',
      height: '100vh',
      display: 'flex',
      flexDirection: 'column',
      padding: '1rem'
    }}>
      <Link href="/" style={{
        display: 'flex',
        alignItems: 'center',
        marginBottom: '3rem',
        textDecoration: 'none',
        color: 'white'
      }}>
        <LayoutDashboard size={32} style={{ marginRight: '1rem' }} />
        <h1 style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>履迹</h1>
      </Link>

      <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
        {routes.map((route) => {
          const Icon = route.icon
          const isActive = pathname === route.href

          return (
            <Link
              key={route.href}
              href={route.href}
              style={{
                display: 'flex',
                alignItems: 'center',
                padding: '0.75rem',
                borderRadius: '0.5rem',
                textDecoration: 'none',
                color: isActive ? 'white' : '#a1a1aa',
                backgroundColor: isActive ? 'rgba(255, 255, 255, 0.1)' : 'transparent',
                fontSize: '0.875rem',
                fontWeight: '500',
                transition: 'all 0.2s',
              }}
            >
              <Icon size={20} style={{ marginRight: '0.75rem' }} />
              {route.label}
            </Link>
          )
        })}
      </div>
    </div>
  )
}
