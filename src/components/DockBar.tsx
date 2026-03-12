'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function DockBar() {
  const pathname = usePathname()

  function isActive(path: string) {
    return pathname === path
  }

  return (
    <div
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: 70,
        background: '#111',
        borderTop: '1px solid #333',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        fontSize: 16,
        zIndex: 1000,
      }}
    >
      <Link
        href="/"
        style={{
          textDecoration: 'none',
          color: isActive('/') ? '#fff' : '#888',
          fontWeight: isActive('/') ? 700 : 400,
        }}
      >
        Тренировка
      </Link>

      <Link
        href="/stats"
        style={{
          textDecoration: 'none',
          color: isActive('/stats') ? '#fff' : '#888',
          fontWeight: isActive('/stats') ? 700 : 400,
        }}
      >
        Аналитика
      </Link>

      <Link
        href="/profile"
        style={{
          textDecoration: 'none',
          color: isActive('/profile') ? '#fff' : '#888',
          fontWeight: isActive('/profile') ? 700 : 400,
        }}
      >
        Профиль
      </Link>
    </div>
  )
}
