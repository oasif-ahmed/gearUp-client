import Navbar from '@/components/shared/navbar'
import Footer from '@/components/shared/footer'
import './globals.css'
import { Inter } from 'next/font/google'
import { getMe } from '@/services/getMe'
import { Toaster } from 'sonner'
import { ThemeProvider } from '@/components/theme-provider'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

export const metadata = {
  title: 'Kitroom — Equipment rental marketplace',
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
          <Navbar user={user} />
          <main className="min-h-screen pb-16 md:pb-0">{children}
            <Toaster richColors position="top-center" />
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  )
}