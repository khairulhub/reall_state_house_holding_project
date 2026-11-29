"use client"

import { useState } from "react"
import { useApp } from "@/lib/store"
import { useSettings } from "@/lib/use-settings"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Building2, Menu, ShoppingCart, User, LogOut, LayoutDashboard, ShieldCheck, HardHat, Phone } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ViewKey } from "@/lib/store"
import Image from "next/image"

const NAV_ITEMS: { key: ViewKey; label: string }[] = [
  { key: "home", label: "Home" }, { key: "shop", label: "Materials" }, { key: "projects", label: "Projects" },
  { key: "services", label: "Services" }, { key: "estimator", label: "Cost Estimator" },
  { key: "quote", label: "Get Quote" }, { key: "contact", label: "Contact" },
]

export function Navbar() {
  const { user, view, setView, logout, cart } = useApp()
  const { settings } = useSettings()
  const [open, setOpen] = useState(false)
  const cartCount = cart.reduce((s, c) => s + c.quantity, 0)

  const navLink = (item: { key: ViewKey; label: string }) => (
    <button key={item.key} onClick={() => { setView(item.key); setOpen(false) }}
      className={cn("text-sm font-medium transition-colors hover:text-primary relative py-1", view === item.key ? "text-primary" : "text-foreground/70")}>
      {item.label}
      {view === item.key && <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-primary rounded-full" />}
    </button>
  )

  return (
    <>
      <div className="hidden lg:block bg-slate-900 text-slate-300 text-xs">
        <div className="container mx-auto flex items-center justify-between px-4 h-9">
          <div className="flex items-center gap-4">
            {settings?.phone && <span className="flex items-center gap-1.5"><Phone className="h-3 w-3" /> {settings.phone}</span>}
            {settings?.email && <span className="flex items-center gap-1.5"><Building2 className="h-3 w-3" /> {settings.email}</span>}
          </div>
          <div className="flex items-center gap-3">
            <button onClick={() => setView("admin-login")} className="flex items-center gap-1 hover:text-amber-400 transition"><ShieldCheck className="h-3 w-3" /> Admin Portal</button>
            <span className="text-slate-600">|</span>
            <button onClick={() => setView("staff-login")} className="flex items-center gap-1 hover:text-amber-400 transition"><HardHat className="h-3 w-3" /> Staff Portal</button>
          </div>
        </div>
      </div>
      <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/80 shadow-sm">
        <div className="container mx-auto flex h-16 items-center justify-between px-4">
          <button onClick={() => setView("home")} className="flex items-center gap-2.5">
            {settings?.logoUrl ? (
              <Image src={settings.logoUrl} alt={settings.logoText || settings.siteName} width={40} height={40} className="rounded-lg" unoptimized />
            ) : (
              <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-amber-700 text-primary-foreground shadow-md"><Building2 className="h-5 w-5" /></div>
            )}
            <div className="flex flex-col leading-none">
              <span className="font-bold text-base tracking-tight">{settings?.logoText || settings?.siteName || "BuildHome BD"}</span>
              <span className="text-[10px] text-muted-foreground">{settings?.tagline || "Construction & Materials"}</span>
            </div>
          </button>
          <nav className="hidden lg:flex items-center gap-6">{NAV_ITEMS.map(navLink)}</nav>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" onClick={() => setView("cart")} className="relative">
              <ShoppingCart className="h-5 w-5" />
              {cartCount > 0 && <span className="absolute -top-1 -right-1 h-5 w-5 rounded-full bg-primary text-primary-foreground text-[10px] font-bold flex items-center justify-center">{cartCount}</span>}
            </Button>
            {user ? (
              <div className="flex items-center gap-2">
                <Button size="sm" onClick={() => setView("dashboard")} className="hidden sm:flex"><LayoutDashboard className="h-4 w-4 mr-1" /> Dashboard</Button>
                <Button variant="ghost" size="icon" onClick={logout} title="Logout"><LogOut className="h-5 w-5" /></Button>
              </div>
            ) : (
              <>
                <Button variant="ghost" size="sm" onClick={() => setView("login")} className="hidden sm:flex"><User className="h-4 w-4 mr-1" /> Login</Button>
                <Button size="sm" onClick={() => setView("register")} className="hidden sm:flex">Sign Up</Button>
              </>
            )}
            <Sheet open={open} onOpenChange={setOpen}>
              <SheetTrigger asChild><Button variant="ghost" size="icon" className="lg:hidden"><Menu className="h-5 w-5" /></Button></SheetTrigger>
              <SheetContent side="right" className="w-72">
                <div className="flex flex-col gap-3 mt-6">
                  {NAV_ITEMS.map((item) => (<button key={item.key} onClick={() => { setView(item.key); setOpen(false) }} className={cn("text-left text-sm font-medium py-2 transition-colors hover:text-primary", view === item.key ? "text-primary" : "text-foreground/70")}>{item.label}</button>))}
                  <div className="border-t my-2" />
                  {!user && <div className="flex flex-col gap-2"><Button variant="outline" onClick={() => { setView("login"); setOpen(false) }}>Login</Button><Button onClick={() => { setView("register"); setOpen(false) }}>Sign Up</Button></div>}
                  {user && <div className="flex flex-col gap-2"><Button onClick={() => { setView("dashboard"); setOpen(false) }}><LayoutDashboard className="h-4 w-4 mr-1" /> Dashboard</Button><Button variant="outline" onClick={logout}>Logout</Button></div>}
                  <div className="border-t my-2" />
                  <button onClick={() => { setView("admin-login"); setOpen(false) }} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition py-2"><ShieldCheck className="h-4 w-4" /> Admin Portal</button>
                  <button onClick={() => { setView("staff-login"); setOpen(false) }} className="flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition py-2"><HardHat className="h-4 w-4" /> Staff Portal</button>
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>
    </>
  )
}

export { NAV_ITEMS }
