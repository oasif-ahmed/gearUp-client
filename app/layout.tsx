import './globals.css'
import { Inter } from 'next/font/google'
import { getMe } from '@/services/getMe'
import { ThemeProvider } from '@/components/theme-provider'
import AppShell from '@/components/shared/app-shell'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata = {
  title: 'Velocity — Equipment rental marketplace',
  description:
    'Rent professional-grade sports, fitness, and production gear by the day from verified providers. Live availability, secure deposits, and doorstep fulfilment.',
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getMe();

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${inter.className} bg-background text-foreground antialiased selection:bg-primary selection:text-primary-foreground`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem
          disableTransitionOnChange
        >
          <AppShell user={user}>{children}</AppShell>
        </ThemeProvider>
      </body>
    </html>
  )
}