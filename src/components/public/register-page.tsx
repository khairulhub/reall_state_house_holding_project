"use client"

import { useState } from "react"
import { useApp } from "@/lib/store"
import { apiPost } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Building2, Loader2, Home, Building } from "lucide-react"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

export function RegisterPage() {
  const { setUser, setView } = useApp()
  const [form, setForm] = useState({ name: "", email: "", phone: "", password: "", role: "CUSTOMER" })
  const [loading, setLoading] = useState(false)

  async function submit(e: React.FormEvent) {
    e.preventDefault()
    setLoading(true)
    try {
      const res = await apiPost("/api/auth/register", form)
      setUser(res.user)
      toast.success(`Account created! Welcome, ${res.user.name}`)
      setView("dashboard")
    } catch (err: any) {
      toast.error(err.message)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="container mx-auto px-4 py-12 flex flex-col items-center">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <div className="mx-auto mb-2 flex h-12 w-12 items-center justify-center rounded-lg bg-primary text-primary-foreground"><Building2 className="h-6 w-6" /></div>
          <CardTitle className="text-2xl">Create Account</CardTitle>
          <CardDescription>Join BuildHome BD platform</CardDescription>
        </CardHeader>
        <form onSubmit={submit}>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>I want to register as</Label>
              <div className="grid grid-cols-2 gap-3">
                {[{ val: "CUSTOMER", label: "Customer", desc: "Buy materials", icon: Home }, { val: "CLIENT", label: "Project Client", desc: "Build a home", icon: Building }].map((opt) => (
                  <button key={opt.val} type="button" onClick={() => setForm({ ...form, role: opt.val })} className={cn("flex flex-col items-center gap-1 p-4 rounded-lg border-2 transition", form.role === opt.val ? "border-primary bg-accent" : "border-border hover:border-primary/50")}>
                    <opt.icon className={cn("h-6 w-6", form.role === opt.val ? "text-primary" : "text-muted-foreground")} />
                    <span className="text-sm font-medium">{opt.label}</span>
                    <span className="text-xs text-muted-foreground">{opt.desc}</span>
                  </button>
                ))}
              </div>
            </div>
            <div className="space-y-2"><Label htmlFor="name">Full Name</Label><Input id="name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required /></div>
            <div className="space-y-2"><Label htmlFor="email">Email</Label><Input id="email" type="email" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} required /></div>
            <div className="space-y-2"><Label htmlFor="phone">Phone</Label><Input id="phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} placeholder="+8801XXXXXXXXX" /></div>
            <div className="space-y-2"><Label htmlFor="rpassword">Password</Label><Input id="rpassword" type="password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} required minLength={6} /></div>
          </CardContent>
          <CardFooter className="flex flex-col gap-3">
            <Button type="submit" className="w-full" disabled={loading}>{loading && <Loader2 className="h-4 w-4 mr-2 animate-spin" />}Create Account</Button>
            <p className="text-sm text-muted-foreground text-center">Already have an account? <button type="button" onClick={() => setView("login")} className="text-primary font-medium hover:underline">Sign in</button></p>
          </CardFooter>
        </form>
      </Card>
    </div>
  )
}
