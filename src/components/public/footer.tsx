"use client"

import { Building2, Phone, Mail, MapPin, Facebook, Youtube, MessageCircle, Instagram, Linkedin, ShieldCheck, HardHat } from "lucide-react"
import { useApp, ViewKey } from "@/lib/store"
import { useSettings } from "@/lib/use-settings"
import Image from "next/image"

export function Footer() {
  const { setView } = useApp()
  const { settings } = useSettings()
  const links: { label: string; view: ViewKey }[] = [
    { label: "Home", view: "home" }, { label: "Materials Shop", view: "shop" },
    { label: "Projects", view: "projects" }, { label: "Services", view: "services" },
    { label: "Cost Estimator", view: "estimator" }, { label: "Get a Quote", view: "quote" },
    { label: "Contact", view: "contact" },
  ]
  return (
    <footer className="mt-auto bg-slate-900 text-slate-300">
      <div className="container mx-auto px-4 py-12">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              {settings?.logoUrl ? (
                <Image src={settings.logoUrl} alt={settings.logoText || ""} width={36} height={36} className="rounded-lg" unoptimized />
              ) : (
                <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gradient-to-br from-amber-500 to-amber-700 text-white"><Building2 className="h-5 w-5" /></div>
              )}
              <span className="font-bold text-white text-lg">{settings?.siteName || "BuildHome BD"}</span>
            </div>
            <p className="text-sm text-slate-400">{settings?.footerText || "Your trusted partner for house, duplex & building construction in Bangladesh."}</p>
            <div className="flex gap-3 pt-2">
              {settings?.facebook && <a href={settings.facebook} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-amber-400 transition"><Facebook className="h-5 w-5" /></a>}
              {settings?.youtube && <a href={settings.youtube} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-amber-400 transition"><Youtube className="h-5 w-5" /></a>}
              {settings?.whatsapp && <a href={settings.whatsapp} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-amber-400 transition"><MessageCircle className="h-5 w-5" /></a>}
              {settings?.instagram && <a href={settings.instagram} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-amber-400 transition"><Instagram className="h-5 w-5" /></a>}
              {settings?.linkedin && <a href={settings.linkedin} target="_blank" rel="noopener noreferrer" className="text-slate-400 hover:text-amber-400 transition"><Linkedin className="h-5 w-5" /></a>}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm text-white">Quick Links</h4>
            <ul className="space-y-2">{links.map((l) => (<li key={l.view}><button onClick={() => setView(l.view)} className="text-sm text-slate-400 hover:text-amber-400 transition">{l.label}</button></li>))}</ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm text-white">Services</h4>
            <ul className="space-y-2 text-sm text-slate-400"><li>Building Construction</li><li>Duplex & Residential</li><li>Commercial Buildings</li><li>Renovation & Remodeling</li><li>Interior Design</li><li>Site Visit & Estimation</li></ul>
          </div>
          <div>
            <h4 className="font-semibold mb-3 text-sm text-white">Contact Us</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              {settings?.phone && <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-amber-500" /> {settings.phone}</li>}
              {settings?.phone2 && <li className="flex items-center gap-2"><Phone className="h-4 w-4 text-amber-500" /> {settings.phone2}</li>}
              {settings?.email && <li className="flex items-center gap-2"><Mail className="h-4 w-4 text-amber-500" /> {settings.email}</li>}
              {settings?.address && <li className="flex items-start gap-2"><MapPin className="h-4 w-4 text-amber-500 mt-0.5 flex-shrink-0" /><span>{settings.address}</span></li>}
            </ul>
            <div className="flex flex-col gap-1.5 mt-4 pt-3 border-t border-slate-800">
              <button onClick={() => setView("admin-login")} className="flex items-center gap-2 text-xs text-slate-500 hover:text-amber-400 transition"><ShieldCheck className="h-3.5 w-3.5" /> Admin Portal</button>
              <button onClick={() => setView("staff-login")} className="flex items-center gap-2 text-xs text-slate-500 hover:text-amber-400 transition"><HardHat className="h-3.5 w-3.5" /> Staff Portal</button>
            </div>
          </div>
        </div>
        <div className="mt-8 pt-6 border-t border-slate-800 flex flex-col sm:flex-row justify-between gap-2 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} {settings?.copyrightText || "BuildHome BD. All rights reserved."}</p>
          <p>Built with Next.js, Three.js & Prisma</p>
        </div>
      </div>
    </footer>
  )
}
