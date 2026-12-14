'use client'

import React from 'react'
import { useTheme } from "@/components/theme-provider";
import { toast } from 'sonner'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Label } from '@/components/ui/label'
import { Button } from '@/components/ui/button'
import { Bell, Moon, Sun, Palette, Monitor } from 'lucide-react'

const themeOptions = [
  { id: 'light', label: 'Light', icon: Sun },
  { id: 'dark', label: 'Dark', icon: Moon },
  { id: 'system', label: 'System', icon: Monitor },
] as const

const SettingPage = () => {
  const { theme, setTheme } = useTheme()
  const [notifications, setNotifications] = React.useState(true)

  const toggleNotifications = () => {
    setNotifications(!notifications)
    toast.success(`Notifications ${!notifications ? 'enabled' : 'disabled'}`)
  }

  const handleThemeChange = (newTheme: (typeof themeOptions)[number]['id']) => {
    setTheme(newTheme)
    toast.success(`Theme changed to ${newTheme}`)
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-12">
      <div className="mb-10 space-y-3">
        <span className="inline-flex items-center gap-2 rounded-full bg-fog px-3.5 py-1.5 text-xs font-semibold text-forest">
          <Palette className="h-3.5 w-3.5" />
          Preferences
        </span>
        <h1 className="text-4xl leading-[1.02] text-foreground">Website settings</h1>
        <p className="max-w-xl text-base leading-relaxed text-muted-foreground">
          Adjust the global configuration and visual identity of Velocity.
        </p>
      </div>

      <div className="grid gap-8">
        {/* Appearance Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime text-forest">
              <Palette className="h-4 w-4" />
            </span>
            <h2 className="text-xl">Appearance</h2>
          </div>

          <Card className="border-border bg-card shadow-none">
            <CardHeader className="pb-3">
              <CardTitle className="text-base font-semibold">Global theme strategy</CardTitle>
              <CardDescription className="text-sm">
                Select how the website appears to you across all sessions.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                {themeOptions.map((opt) => {
                  const active = theme === opt.id
                  const Icon = opt.icon
                  return (
                    <button
                      key={opt.id}
                      onClick={() => handleThemeChange(opt.id)}
                      className={`flex flex-col items-center justify-center rounded-[10px] border-2 p-6 transition-all ${
                        active
                          ? 'border-forest bg-linen text-forest dark:border-lime dark:bg-white/5 dark:text-lime'
                          : 'border-border text-muted-foreground hover:border-forest/30'
                      }`}
                    >
                      <Icon className="mb-3 h-7 w-7" />
                      <span className="text-sm font-semibold">{opt.label}</span>
                    </button>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Notifications Section */}
        <section className="space-y-4">
          <div className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-lime text-forest">
              <Bell className="h-4 w-4" />
            </span>
            <h2 className="text-xl">System notifications</h2>
          </div>

          <Card className="border-border bg-card shadow-none">
            <CardContent className="pt-6">
              <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
                <div className="space-y-1">
                  <Label className="text-base font-semibold">Push alerts</Label>
                  <p className="text-sm text-muted-foreground">
                    Receive real-time updates about rentals, messages, and platform news.
                  </p>
                </div>
                <Button
                  variant={notifications ? 'default' : 'outline'}
                  onClick={toggleNotifications}
                  className="text-sm font-semibold"
                >
                  {notifications ? 'Enabled' : 'Disabled'}
                </Button>
              </div>
            </CardContent>
          </Card>
        </section>

        {/* Persistence Info */}
        <div className="rounded-[10px] bg-fog p-4">
          <p className="text-center text-xs text-muted-foreground">
            Settings are persisted to your local browser storage and stay active across all
            sessions.
          </p>
        </div>
      </div>
    </div>
  )
}

export default SettingPage
