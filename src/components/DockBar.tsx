'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Activity, BarChart3, User } from 'lucide-react'

const TABBAR_HEIGHT = 75

export default function DockBar() {
  const pathname = usePathname()

  function isActive(path: string) {
    return pathname === path
  }

  const tabs = [
    {
      href: '/',
      label: 'Тренировка',
      icon: Activity,
    },
    {
      href: '/stats',
      label: 'Аналитика',
      icon: BarChart3,
    },
    {
      href: '/profile',
      label: 'Профиль',
      icon: User,
    },
  ]

  // iOS-like system palette (tuned for the app's dark UI)
  const accent = '#007AFF'
  const inactive = '#8E8E93'
  const labelTextActive = accent
  const background = 'rgba(18,18,18,0.78)'

  return (
    <nav
      style={{
        position: 'fixed',
        left: 0,
        right: 0,
        bottom: 0,
        height: `calc(${TABBAR_HEIGHT}px + env(safe-area-inset-bottom, 0px))`,
        padding: `8px 8px calc(10px + env(safe-area-inset-bottom, 0px))`,
        background: background,
        borderTop: '1px solid #1C1C1E',
        display: 'flex',
        justifyContent: 'space-around',
        alignItems: 'center',
        gap: 8,
        fontSize: 11,
        zIndex: 1000,
        WebkitBackdropFilter: 'saturate(180%) blur(24px)',
        backdropFilter: 'saturate(180%) blur(24px)',
        fontFamily: 'system-ui, -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif',
        boxSizing: 'border-box',
      }}
      role="tablist"
    >
      {tabs.map((tab) => {
        const active = isActive(tab.href)
        const Icon = tab.icon
        return (
          <Link
            key={tab.href}
            href={tab.href}
            aria-current={active ? 'page' : undefined}
            role="tab"
            prefetch={false}
            style={{
              textDecoration: 'none',
              color: active ? labelTextActive : inactive,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              flex: 1,
              minWidth: 0,
              height: TABBAR_HEIGHT,
              justifyContent: 'center',
              fontWeight: 600,
              transition:
                'color 0.22s cubic-bezier(.4,.01,0,1), background 0.22s cubic-bezier(.4,.01,0,1), transform 0.18s cubic-bezier(.4,.01,0,1)',
              background: 'transparent',
              border: 'none',
              WebkitTapHighlightColor: 'transparent',
              userSelect: 'none',
              outline: 'none',
            }}
          >
            <span
              aria-hidden
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 28,
                width: 28,
                marginBottom: 4,
                transition: 'transform 0.18s',
                transform: active ? 'scale(1.03)' : 'scale(1)',
                color: active ? accent : inactive,
              }}>
              <Icon size={26} strokeWidth={active ? 2.6 : 2} />
            </span>
            {active && (
              <span
                aria-hidden
                style={{
                  width: 18,
                  height: 3,
                  borderRadius: 2,
                  background: accent,
                  opacity: 0.95,
                  marginTop: -1,
                }}
              />
            )}
            <span
              style={{
                fontSize: 11.5,
                lineHeight: 1.15,
                color: active ? labelTextActive : inactive,
                fontWeight: active ? 600 : 500,
                marginTop: active ? 4 : 6,
                marginBottom: 0,
                textAlign: 'center',
                maxWidth: '100%',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                letterSpacing: '0.02em',
                paddingBottom: 2,
              }}
            >
              {tab.label}
            </span>
          </Link>
        )
      })}
    </nav>
  )
}
