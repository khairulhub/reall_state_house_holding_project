"use client"

import { useState } from "react"
import { useApp } from "@/lib/store"
import { DashboardShell } from "./shell"
import { AdminPanel } from "./admin/panel"
import { CustomerDashboard } from "./customer/dashboard"
import { ClientDashboard } from "./client/dashboard"
import { EngineerDashboard } from "./engineer/dashboard"
import { DealerDashboard } from "./dealer/dashboard"
import { Button } from "@/components/ui/button"
import { Lock } from "lucide-react"

export function DashboardRouter() {
  const { user, setView } = useApp()
  const [active, setActive] = useState("dashboard")

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center space-y-4">
          <Lock className="h-12 w-12 mx-auto text-muted-foreground" />
          <h2 className="text-xl font-semibold">Please log in to access your dashboard</h2>
          <Button onClick={() => setView("login")}>Go to Login</Button>
        </div>
      </div>
    )
  }

  if (user.role === "ADMIN") return <AdminPanel user={user} active={active} setActive={setActive} />
  if (user.role === "CUSTOMER") return <CustomerDashboard user={user} active={active} setActive={setActive} />
  if (user.role === "CLIENT") return <ClientDashboard user={user} active={active} setActive={setActive} />
  if (user.role === "ENGINEER") return <EngineerDashboard user={user} active={active} setActive={setActive} />
  if (user.role === "DEALER") return <DealerDashboard user={user} active={active} setActive={setActive} />

  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center space-y-4">
        <h2 className="text-xl font-semibold">You are browsing as a visitor</h2>
        <p className="text-muted-foreground">Create an account to access your dashboard</p>
        <div className="flex gap-2 justify-center">
          <Button onClick={() => setView("register")}>Sign Up</Button>
          <Button variant="outline" onClick={() => setView("home")}>Back to Home</Button>
        </div>
      </div>
    </div>
  )
}
