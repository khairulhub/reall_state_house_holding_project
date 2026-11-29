"use client"

import { useState } from "react"
import { useApp } from "@/lib/store"
import { apiPost } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Loader2 } from "lucide-react"
import { toast } from "sonner"

const DEMO = [
  { email: "admin@buildhome.com", role: "Super Admin", perms: "All access", color: "bg-red-500" },
  { email: "manager@buildhome.com", role: "Sales Manager", perms: "Products, Orders, Quotes", color: "bg-amber-500" },
  { email: "customer@buildhome.com", role: "Customer", perms: "Orders & invoices", color: "bg-blue-500" },
  { email: "client@buildhome.com", role: "Project Client", perms: "Project tracking", color: "bg-green-500" },
  { email: "engineer@buildhome.com", role: "Site Engineer", perms: "Reports & uploads", color: "bg-purple-500" },
  { email: "dealer@buildhome.com", role: "Dealer/Reseller", perms: "Sell & track commission", color: "bg-teal-500" },
]

export function LoginPage() {
  const { setUser, setView } = useApp()
  const [email, setEmail] = useState("admin@buildhome.com")
  const [password, setPassword] = useState("123456")
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await apiPost("/api/auth/login", { email, password })
      setUser(res.user)
      toast.success(`Welcome back, ${res.user.name}!`)
      setView("dashboard")
    } catch (err: any) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  function quickLogin(em: string) { setEmail(em); setPassword("123456") }

  return (
    <div className="container mx-auto px-4 py-12 flex flex-col items-center min-h-[calc(100vh-4rem)]">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground"><Building2 className="h-6 w-6" /></div>
          <CardTitle className="text-2xl">Welcome Back</CardTitle>
          <CardDescription>Sign in to your BuildHome account</CardDescription>
        </CardHeader>
        <form onSubmit={submit}>
          <CardContent className="space-y-4">
            <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required /></div>
            <div className="space-y-2"><Label htmlFor="password">Password</Label><Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required /></div>
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button type="submit" className="w-full" disabled={loading}>{loading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Sign In</Button>
            <p className="text-sm text-muted-foreground text-center">Don&apos;t have an account? <button type="button" onClick={() => setView("register")} className="text-primary font-medium hover:underline">Sign up</button></p>
          </CardFooter>
        </form>
      </Card>
      <div className="w-full max-w-md mt-6">
        <p className="text-center text-sm text-muted-foreground mb-3">Quick demo login (password: 123456)</p>
        <div className="grid gap-2">
          {DEMO.map((d) => (
            <button key={d.email} onClick={() => quickLogin(d.email)} className="flex items-center gap-3 p-3 rounded-lg border bg-card hover:bg-accent transition text-left">
              <span className={`h-2.5 w-2.5 rounded-full ${d.color}`} />
              <div className="flex-1 min-w-0"><p className="text-sm font-medium truncate">{d.email}</p><p className="text-xs text-muted-foreground">{d.role} · {d.perms}</p></div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
