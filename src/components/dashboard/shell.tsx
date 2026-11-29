"use client"

import { useState } from "react"
import { useApp } from "@/lib/store"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent } from "@/components/ui/sheet"
import {
  Building2, Menu, LogOut, Home, Bell,
  LayoutDashboard, Package, ShoppingCart, ClipboardList, Users, ShieldCheck,
  Wallet, FileBarChart, Settings, HardHat, Briefcase, MessageSquare, Upload, MapPin,
} from "lucide-react"
import type { SessionUser } from "@/lib/auth"

interface NavItem { key: string; label: string; icon: any; perm?: string }

const NAV_BY_ROLE: Record<string, NavItem[]> = {
  CUSTOMER: [
    { key: "overview", label: "Overview", icon: LayoutDashboard },
    { key: "orders", label: "My Orders", icon: ShoppingCart },
    { key: "quotes", label: "Quote Requests", icon: ClipboardList },
    { key: "profile", label: "Profile", icon: Users },
  ],
  CLIENT: [
    { key: "overview", label: "Overview", icon: LayoutDashboard },
    { key: "projects", label: "My Projects", icon: Briefcase },
    { key: "payments", label: "Payments & Dues", icon: Wallet },
    { key: "messages", label: "Messages", icon: MessageSquare },
    { key: "profile", label: "Profile", icon: Users },
  ],
  ENGINEER: [
    { key: "overview", label: "Overview", icon: LayoutDashboard },
    { key: "tasks", label: "My Tasks", icon: HardHat },
    { key: "reports", label: "Site Reports", icon: FileBarChart },
    { key: "uploads", label: "Media Upload", icon: Upload },
    { key: "visits", label: "Site Visits", icon: MapPin },
    { key: "profile", label: "Profile", icon: Users },
  ],
  DEALER: [
    { key: "overview", label: "Overview", icon: LayoutDashboard },
    { key: "products", label: "My Products", icon: Package },
    { key: "sales", label: "Sales", icon: ShoppingCart },
    { key: "profile", label: "Profile", icon: Users },
  ],
  ADMIN: [
    { key: "dashboard", label: "Dashboard", icon: LayoutDashboard, perm: "dashboard" },
    { key: "products", label: "Products", icon: Package, perm: "products" },
    { key: "categories", label: "Categories", icon: Package, perm: "categories" },
    { key: "orders", label: "Orders", icon: ShoppingCart, perm: "orders" },
    { key: "projects", label: "Projects", icon: Briefcase, perm: "projects" },
    { key: "sitevisits", label: "Site Visits", icon: MapPin, perm: "sitevisits" },
    { key: "quotes", label: "Quote Requests", icon: ClipboardList, perm: "quotes" },
    { key: "dealers", label: "Dealers", icon: HardHat, perm: "dealers" },
    { key: "users", label: "Users", icon: Users, perm: "users" },
    { key: "roles", label: "Roles & Permissions", icon: ShieldCheck, perm: "roles" },
    { key: "finance", label: "Accounts & Finance", icon: Wallet, perm: "finance" },
    { key: "reports", label: "Reports", icon: FileBarChart, perm: "reports" },
    { key: "uploads", label: "File Uploads", icon: Upload, perm: "uploads" },
    { key: "settings", label: "Settings", icon: Settings, perm: "settings" },
  ],
}

export interface DashboardShellProps {
  user: SessionUser
  active: string
  onNavigate: (key: string) => void
  title: string
  subtitle?: string
  actions?: React.ReactNode
  children: React.ReactNode
}

export function DashboardShell({ user, active, onNavigate, title, subtitle, actions, children }: DashboardShellProps) {
  const { setView, logout } = useApp()
  const [mobileOpen, setMobileOpen] = useState(false)
  const nav = (NAV_BY_ROLE[user.role] || []).filter((item) => {
    if (!item.perm) return true
    if (user.role !== "ADMIN") return true
    return user.permissions.includes(item.perm)
  })

  const roleLabel: Record<string, string> = {
    ADMIN: "Administrator", CUSTOMER: "Customer", CLIENT: "Project Client",
    ENGINEER: "Site Engineer", VISITOR: "Visitor", DEALER: "Dealer",
  }
  const roleColor: Record<string, string> = {
    ADMIN: "bg-red-100 text-red-700", CUSTOMER: "bg-blue-100 text-blue-700",
    CLIENT: "bg-green-100 text-green-700", ENGINEER: "bg-purple-100 text-purple-700",
    VISITOR: "bg-gray-100 text-gray-700", DEALER: "bg-teal-100 text-teal-700",
  }

  const renderSidebar = () => (
    <div className="flex flex-col h-full">
      <div className="p-4 border-b">
        <button onClick={() => setView("home")} className="flex items-center gap-2">
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Building2 className="h-4 w-4" />
          </div>
          <div className="text-left">
            <div className="font-bold text-sm">BuildHome BD</div>
            <div className="text-[10px] text-muted-foreground">Dashboard</div>
          </div>
        </button>
      </div>
      <div className="p-3 border-b">
        <div className="flex items-center gap-3 p-2 rounded-lg bg-muted/50">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">
            {user.name.charAt(0).toUpperCase()}
          </div>
          <div className="flex-1 min-w-0">
            <div className="text-sm font-medium truncate">{user.name}</div>
            <div className={cn("inline-block text-[10px] px-1.5 py-0.5 rounded-full font-medium", roleColor[user.role])}>
              {roleLabel[user.role]}
            </div>
          </div>
        </div>
      </div>
      <nav className="flex-1 overflow-y-auto p-3 space-y-1">
        {nav.map((item) => (
          <button key={item.key} onClick={() => { onNavigate(item.key); setMobileOpen(false) }}
            className={cn("flex items-center gap-3 w-full px-3 py-2 rounded-md text-sm font-medium transition-colors",
              active === item.key ? "bg-primary text-primary-foreground" : "text-muted-foreground hover:bg-accent hover:text-accent-foreground")}>
            <item.icon className="h-4 w-4 flex-shrink-0" />
            <span className="truncate">{item.label}</span>
          </button>
        ))}
      </nav>
      <div className="p-3 border-t space-y-1">
        <button onClick={() => setView("home")} className="flex items-center gap-3 w-full px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:bg-accent transition">
          <Home className="h-4 w-4" /> Back to Site
        </button>
        <button onClick={logout} className="flex items-center gap-3 w-full px-3 py-2 rounded-md text-sm font-medium text-muted-foreground hover:bg-accent transition">
          <LogOut className="h-4 w-4" /> Logout
        </button>
      </div>
    </div>
  )

  return (
    <div className="min-h-screen flex bg-muted/20">
      <aside className="hidden lg:flex w-64 flex-col border-r bg-background sticky top-0 h-screen">{renderSidebar()}</aside>
      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent side="left" className="w-64 p-0">{renderSidebar()}</SheetContent>
      </Sheet>
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-background px-4 lg:px-6">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setMobileOpen(true)}>
            <Menu className="h-5 w-5" />
          </Button>
          <div className="flex-1 min-w-0">
            <h1 className="text-lg font-semibold truncate">{title}</h1>
            {subtitle && <p className="text-xs text-muted-foreground truncate">{subtitle}</p>}
          </div>
          <div className="flex items-center gap-2">{actions}
            <Button variant="ghost" size="icon" title="Notifications"><Bell className="h-5 w-5" /></Button>
          </div>
        </header>
        <main className="flex-1 p-4 lg:p-6 overflow-x-hidden">{children}</main>
      </div>
    </div>
  )
}

export function StatCard({ label, value, icon: Icon, hint, color = "primary" }: {
  label: string; value: string | number; icon: any; hint?: string; color?: string
}) {
  return (
    <div className="rounded-lg border bg-card p-4">
      <div className="flex items-center justify-between">
        <span className="text-sm text-muted-foreground">{label}</span>
        <Icon className={cn("h-4 w-4", `text-${color}`)} />
      </div>
      <div className="text-2xl font-bold mt-2">{value}</div>
      {hint && <div className="text-xs text-muted-foreground mt-1">{hint}</div>}
    </div>
  )
}
