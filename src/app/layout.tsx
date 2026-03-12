import './globals.css'
import DockBar from '@/components/DockBar'

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="ru">
      <body style={{ margin: 0, background: '#0b0b0b', color: '#fff' }}>
        <div style={{ paddingBottom: 80 }}>
          {children}
        </div>

        <DockBar />
      </body>
    </html>
  )
}
