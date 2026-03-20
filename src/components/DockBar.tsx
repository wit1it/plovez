'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'

export default function DockBar() {
  const pathname = usePathname()

  function isActive(path: string) {
    return pathname === path
  }

  // Basic iOS tab bar icons using SVG
  const tabs = [
    {
      href: '/',
      label: 'Тренировка',
      iconOutline: (
        <svg width="28" height="28" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 28 28">
          <rect x="5" y="8" width="18" height="13" rx="3" />
          <path d="M9 8V5a5 5 0 0 1 10 0v3" />
        </svg>
      ),
      iconSolid: (
        <svg width="28" height="28" fill="none" stroke="#007AFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 28 28">
          <rect x="5" y="8" width="18" height="13" rx="3" fill="#007AFF" stroke="#007AFF"/>
          <path d="M9 8V5a5 5 0 0 1 10 0v3" stroke="#fff"/>
        </svg>
      ),
    },
    {
      href: '/stats',
      label: 'Аналитика',
      iconOutline: (
        <svg width="28" height="28" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 28 28">
          <rect x="6" y="14" width="3" height="7" rx="1.5"/>
          <rect x="12.5" y="10" width="3" height="11" rx="1.5"/>
          <rect x="19" y="6" width="3" height="15" rx="1.5"/>
        </svg>
      ),
      iconSolid: (
        <svg width="28" height="28" fill="none" stroke="#007AFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 28 28">
          <rect x="6" y="14" width="3" height="7" rx="1.5" fill="#007AFF" stroke="#007AFF"/>
          <rect x="12.5" y="10" width="3" height="11" rx="1.5" fill="#007AFF" stroke="#007AFF"/>
          <rect x="19" y="6" width="3" height="15" rx="1.5" fill="#007AFF" stroke="#007AFF"/>
        </svg>
      ),
    },
    {
      href: '/profile',
      label: 'Профиль',
      iconOutline: (
        <svg width="28" height="28" fill="none" stroke="#888" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" viewBox="0 0 28 28">
          <circle cx="14" cy="11" r="5"/>
          <path d="M5 23a9 9 0 0 1 18 0"/>
        </svg>
      ),
      iconSolid: (
        <svg width="28" height="28" fill="none" viewBox="0 0 28 28">
          <circle cx="14" cy="11" r="5" fill="#007AFF"/>
          <path d="M5 23a9 9 0 0 1 18 0" stroke="#007AFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="#007AFF"/>
          <circle cx="14" cy="11" r="5" stroke="#fff" strokeWidth="2" fill="none"/>
          <path d="M5 23a9 9 0 0 1 18 0" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" fill="none"/>
        </svg>
      ),
    },
  ]

  return (
    <nav
      style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        height: 75,
        background: 'rgba(248,248,250,0.97)',
        borderTop: '1px solid #E5E5EA',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        fontSize: 12,
        zIndex: 1000,
        boxShadow: '0 0.5px 10px rgba(0,0,0,0.05)',
        WebkitBackdropFilter: 'blur(12px)',
        backdropFilter: 'blur(12px)',
      }}
    >
      {tabs.map(tab => {
        const active = isActive(tab.href)
        return (
          <Link
            key={tab.href}
            href={tab.href}
            style={{
              textDecoration: 'none',
              color: active ? '#007AFF' : '#636366',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              flex: 1,
              padding: '8px 0 6px 0',
              fontWeight: active ? 600 : 400,
              transition: 'color 0.2s',
              // Touch feedback
              WebkitTapHighlightColor: 'transparent',
              background: 'none',
            }}
          >
            <span
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 30,
                width: 30,
                marginBottom: 2,
              }}
            >
              {active ? tab.iconSolid : tab.iconOutline}
            </span>
            <span
              style={{
                fontSize: 12,
                letterSpacing: 0.1,
                marginTop: 0,
                color: active ? '#007AFF' : '#636366',
                fontWeight: active ? 600 : 400,
              }}
            >
              {tab.label}
            </span>
            {active && (
              <span
                style={{
                  display: 'block',
                  width: 28,
                  height: 3,
                  marginTop: 3,
                  borderRadius: 2,
                  background: '#007AFF',
                  opacity: 0.55,
                }}
              />
            )}
          </Link>
        )
      })}
    </nav>
  )
}
