"use client"

import { useState } from "react"
import { useApp } from "@/lib/store"
import { apiPost } from "@/lib/api"
import { useSettings } from "@/lib/use-settings"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { ShieldCheck, Loader2, ArrowLeft, Lock } from "lucide-react"
import { toast } from "sonner"

export function AdminLoginPage() {
  const { setUser, setView } = useApp()
  const { settings } = useSettings()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await apiPost("/api/auth/login", { email, password, loginType: "admin" })
      setUser(res.user)
      toast.success(`Welcome, ${res.user.name}`)
      setView("dashboard")
    } catch (err: any) { toast.error(err.message) }
    finally { setLoading(false) }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-900 via-slate-800 to-amber-950 p-4">
      <div className="w-full max-w-md">
        <Card className="border-slate-700 bg-slate-900/80 backdrop-blur shadow-2xl">
          <CardHeader className="text-center space-y-3">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-gradient-to-br from-amber-500 to-amber-700 shadow-lg">
              <ShieldCheck className="h-8 w-8 text-white" />
            </div>
            <div>
              <CardTitle className="text-2xl text-white">Admin Portal</CardTitle>
              <CardDescription className="text-slate-400">Secure access for {settings?.siteName || "BuildHome BD"} administrators</CardDescription>
            </div>
          </CardHeader>
          <form onSubmit={submit}>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="admin-email" className="text-slate-300">Admin Email</Label>
                <Input id="admin-email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="admin@buildhome.com" required className="bg-slate-800 border-slate-700 text-white placeholder:text-slate-500" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="admin-password" className="text-slate-300">Password</Label>
                <Input id="admin-password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required className="bg-slate-800 border-slate-700 text-white" />
              </div>
              <div className="flex items-center gap-2 text-xs text-amber-400/80 bg-amber-950/30 rounded-md p-2.5 border border-amber-900/30">
                <Lock className="h-3.5 w-3.5 flex-shrink-0" />
                <span>Only administrator accounts can access this portal.</span>
              </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-3">
              <Button type="submit" className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-700 hover:to-amber-800" disabled={loading}>
                {loading ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <ShieldCheck className="h-4 w-4 mr-2" />}Sign In to Admin Panel
              </Button>
              <button type="button" onClick={() => setView("home")} className="text-sm text-slate-400 hover:text-white transition flex items-center gap-1">
                <ArrowLeft className="h-3 w-3" /> Back to website
              </button>
            </CardFooter>
          </form>
        </Card>
        <p className="text-center text-xs text-slate-500 mt-4">Demo: admin@buildhome.com / 123456</p>
      </div>
    </div>
  )
}
