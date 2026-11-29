"use client"

import { Building2, Phone, Mail, MapPin, Facebook, Youtube, MessageCircle } from "lucide-react"
import { useApp, ViewKey } from "@/lib/store"

export function Footer() {
  const { setView } = useApp()
  const links: { label: string; view: ViewKey }[] = [
    { label: "Home", view: "home" }, { label: "Materials Shop", view: "shop" },
    { label: "Projects", view: "projects" }, { label: "Services", view: "services" },
    { label: "Cost Estimator", view: "estimator" }, { label: "Get a Quote", view: "quote" },
    { label: "Contact", view: "contact" },
  ]
  return (
    <footer className="mt-auto border-t bg-muted/30">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground"><Building2 className="h-5 w-5" /></div>
              <span className="font-bold">BuildHome BD</span>
            </div>
            <p className="text-sm text-muted-foreground">Your trusted partner for house, duplex & building construction in Bangladesh. Materials, project tracking, and transparent estimation — all in one platform.</p>
          </div>
          <div><h4 className="font-semibold mb-3 text-sm">Quick Links</h4><ul className="space-y-2">{links.map((l) => (<li key={l.view}><button onClick={() => setView(l.view)} className="text-sm text-muted-foreground hover:text-primary transition">{l.label}</button></li>))}</ul></div>
          <div><h4 className="font-semibold mb-3 text-sm">Services</h4><ul className="space-y-2 text-sm text-muted-foreground"><li>Building Construction</li><li>Duplex & Residential</li><li>Commercial Buildings</li><li>Renovation & Remodeling</li><li>Interior Design</li><li>Site Visit & Estimation</li></ul></div>
          <div><h4 className="font-semibold mb-3 text-sm">Contact Us</h4><ul className="space-y-2 text-sm text-muted-foreground"><li className="flex items-center gap-2"><Phone className="h-4 w-4" /> +880 1711-111111</li><li className="flex items-center gap-2"><Mail className="h-4 w-4" /> info@buildhome.com</li><li className="flex items-center gap-2"><MapPin className="h-4 w-4" /> Banani, Dhaka 1213</li></ul><div className="flex gap-3 mt-4"><a href="#" className="text-muted-foreground hover:text-primary"><Facebook className="h-5 w-5" /></a><a href="#" className="text-muted-foreground hover:text-primary"><Youtube className="h-5 w-5" /></a><a href="#" className="text-muted-foreground hover:text-primary"><MessageCircle className="h-5 w-5" /></a></div></div>
        </div>
        <div className="mt-8 pt-6 border-t flex flex-col sm:flex-row justify-between gap-2 text-xs text-muted-foreground"><p>© {new Date().getFullYear()} BuildHome BD. All rights reserved.</p><p>Built with Next.js, Three.js & Prisma</p></div>
      </div>
    </footer>
  )
}
