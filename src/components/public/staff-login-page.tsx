"use client"

import { useState } from "react"
import { useApp } from "@/lib/store"
import { apiPost } from "@/lib/api"
import { useSettings } from "@/lib/use-settings"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { HardHat, Loader2, ArrowLeft } from "lucide-react"
import { toast } from "sonner"

export function StaffLoginPage() {
  const { setUser, setView } = useApp()
  const { settings } = useSettings()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await apiPost("/api/auth/login", { email, password, loginType: "staff" })
      setUser(res.user)
      toast.success(`Welcome, ${res.user.name}`)
      setView("dashboard")
    } catch (err: any) { toast.error(err.message) }
    finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-100 to-amber-50 p-4">
      <div className="w-full max-w-md">
        <Card className="shadow-xl border-amber-200">
          <CardHeader className="text-center space-y-3">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-orange-600 shadow-lg">
              <HardHat className="h-8 w-8 text-white" />
            </div>
            <div>
              <CardTitle className="text-2xl">Staff Portal</CardTitle>
              <CardDescription>For engineers, dealers, and staff of {settings?.siteName || "BuildHome BD"}</CardDescription>
            </div>
          </CardHeader>
          <form onSubmit={submit}>
            <CardContent className="space-y-4">
              <div className="space-y-2"><Label htmlFor="staff-email">Staff Email</Label><Input id="staff-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="engineer@buildhome.com" required /></div>
              <div className="space-y-2"><Label htmlFor="staff-password">Password</Label><Input id="staff-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-md bg-amber-50 border border-amber-200 p-2.5"><p className="font-medium text-amber-800">Engineers</p><p className="text-amber-600">engineer@buildhome.com</p></div>
                <div className="rounded-md bg-teal-50 border border-teal-200 p-2.5"><p className="font-medium text-teal-800">Dealers</p><p className="text-teal-600">dealer@buildhome.com</p></div>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-3">
              <Button type="submit" className="w-full" disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <HardHat className="h-4 w-4 mr-2" />}Sign In to Staff Portal
              </Button>
              <button type="button" onClick={() => setView("home")} className="text-sm text-muted-foreground hover:text-foreground transition flex items-center gap-1">
                <ArrowLeft className="h-3 w-3" /> Back to website
              </button>
            </CardFooter>
          </form>
        </Card>
        <p className="text-center text-xs text-muted-foreground mt-4">Password for all demo accounts: 123456</p>
      </div>
    </div>
  )
}
