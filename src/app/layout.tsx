import './globals.css'
import DockBar from '@/components/DockBar'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="ru">
      <body
        style={{
          margin: 0,
          background: '#0b0b0b',
          color: '#fff',
          display: 'flex',
          justifyContent: 'center'
        }}
      >
        <div
          style={{
            width: '100%',
            maxWidth: 480,
            minHeight: '100vh',
            position: 'relative',
            paddingBottom: 80,
            boxSizing: 'border-box'
          }}
        >
          {children}

          <DockBar />
        </div>
      </body>
    </html>
  )
}
