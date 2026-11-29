"use client"

import { useState } from "react"
import { useApp } from "@/lib/store"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet"
import { Building2, Menu, ShoppingCart, User, LogOut, LayoutDashboard } from "lucide-react"
import { cn } from "@/lib/utils"
import type { ViewKey } from "@/lib/store"

const NAV_ITEMS: { key: ViewKey; label: string }[] = [
  { key: "home", label: "Home" },
  { key: "shop", label: "Materials" },
  { key: "projects", label: "Projects" },
  { key: "services", label: "Services" },
  { key: "estimator", label: "Cost Estimator" },
  { key: "quote", label: "Get Quote" },
  { key: "contact", label: "Contact" },
]

export function Navbar() {
  const { user, view, setView, logout, cart } = useApp()
  const [open, setOpen] = useState(false)
  const cartCount = cart.reduce((s, c) => s + c.quantity, 0)

  const navLink = (item: { key: ViewKey; label: string }) => (
    <button key={item.key} onClick={() => { setView(item.key); setOpen(false) }}
      className={cn("text-sm font-medium transition-colors hover:text-primary", view === item.key ? "text-primary" : "text-foreground/70")}>
      {item.label}
    </button>
  )

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <button onClick={() => setView("home")} className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Building2 className="h-5 w-5" />
          </div>
          <div className="flex flex-col leading-none">
            <span className="font-bold text-base">BuildHome BD</span>
            <span className="text-[10px] text-muted-foreground">Construction & Materials</span>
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
              <div className="flex flex-col gap-4 mt-6">
                {NAV_ITEMS.map((item) => (<button key={item.key} onClick={() => { setView(item.key); setOpen(false) }} className={cn("text-left text-sm font-medium py-2 transition-colors hover:text-primary", view === item.key ? "text-primary" : "text-foreground/70")}>{item.label}</button>))}
                {!user && <div className="flex flex-col gap-2 mt-4"><Button variant="outline" onClick={() => { setView("login"); setOpen(false) }}>Login</Button><Button onClick={() => { setView("register"); setOpen(false) }}>Sign Up</Button></div>}
                {user && <div className="flex flex-col gap-2 mt-4"><Button onClick={() => { setView("dashboard"); setOpen(false) }}><LayoutDashboard className="h-4 w-4 mr-1" /> Dashboard</Button><Button variant="outline" onClick={logout}>Logout</Button></div>}
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  )
}

export { NAV_ITEMS }
