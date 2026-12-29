import './globals.css'
import { Inter, DM_Sans } from 'next/font/google'
import { getMe } from '@/services/getMe'
import { ThemeProvider } from '@/components/theme-provider'
import AppShell from '@/components/shared/app-shell'
import { rentalConfig } from '@/lib/rental.config'
import { getActivePlatformConfig } from '@/lib/get-platform-config'

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
  display: 'swap',
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  display: 'swap',
})

export const metadata = {
  title: `${rentalConfig.brand.name} — ${rentalConfig.terminology.itemSingular} rental marketplace`,
  description: rentalConfig.brand.tagline,
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const user = await getMe();
  const activeConfig = await getActivePlatformConfig(user?.email, user?.role, user?.id);

  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.variable} ${dmSans.variable} ${inter.className} bg-background text-foreground antialiased selection:bg-primary selection:text-primary-foreground`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="light"
          enableSystem={false}
          disableTransitionOnChange
        >
          <AppShell user={user} platformConfig={activeConfig}>{children}</AppShell>
        </ThemeProvider>
      </body>
    </html>
  )
}