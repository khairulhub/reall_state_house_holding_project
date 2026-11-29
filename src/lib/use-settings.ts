"use client"

import { useState, useEffect } from "react"
import { apiGet } from "./api"

export interface SiteSettings {
  siteName: string
  tagline: string
  logoUrl: string | null
  logoText: string
  heroTitle: string
  heroSubtitle: string
  heroImage: string | null
  phone: string
  phone2: string | null
  email: string
  email2: string | null
  address: string
  website: string
  facebook: string | null
  youtube: string | null
  whatsapp: string | null
  instagram: string | null
  linkedin: string | null
  footerText: string
  copyrightText: string
  primaryColor: string
  currency: string
}

let cachedSettings: SiteSettings | null = null

export function useSettings() {
  const [settings, setSettings] = useState<SiteSettings | null>(cachedSettings)
  const [loading, setLoading] = useState(!cachedSettings)

  useEffect(() => {
    if (cachedSettings) return
    let active = true
    apiGet<{ settings: SiteSettings }>("/api/settings")
      .then((res) => {
        if (!active) return
        cachedSettings = res.settings
        setSettings(res.settings)
      })
      .catch(() => {
        if (!active) return
        const defaults: SiteSettings = {
          siteName: "BuildHome BD", tagline: "Construction & Materials Platform",
          logoUrl: null, logoText: "BuildHome BD",
          heroTitle: "Build Your Dream Home with Confidence",
          heroSubtitle: "Construction materials, project tracking, and transparent estimation — all in one platform.",
          heroImage: null, phone: "+880 1711-111111", phone2: null,
          email: "info@buildhome.com", email2: null,
          address: "House 12, Road 5, Banani, Dhaka 1213, Bangladesh",
          website: "www.buildhome.com",
          facebook: null, youtube: null, whatsapp: null, instagram: null, linkedin: null,
          footerText: "Your trusted partner for house, duplex & building construction in Bangladesh.",
          copyrightText: "BuildHome BD. All rights reserved.",
          primaryColor: "#b45309", currency: "BDT",
        }
        cachedSettings = defaults
        setSettings(defaults)
      })
      .finally(() => { if (active) setLoading(false) })
    return () => { active = false }
  }, [])

  return { settings, loading }
}

export function getDefaultSettings(): SiteSettings {
  return cachedSettings || {
    siteName: "BuildHome BD", tagline: "Construction & Materials Platform",
    logoUrl: null, logoText: "BuildHome BD",
    heroTitle: "Build Your Dream Home with Confidence",
    heroSubtitle: "Construction materials, project tracking, and transparent estimation — all in one platform.",
    heroImage: null, phone: "+880 1711-111111", phone2: null,
    email: "info@buildhome.com", email2: null,
    address: "House 12, Road 5, Banani, Dhaka 1213, Bangladesh",
    website: "www.buildhome.com",
    facebook: null, youtube: null, whatsapp: null, instagram: null, linkedin: null,
    footerText: "Your trusted partner for house, duplex & building construction in Bangladesh.",
    copyrightText: "BuildHome BD. All rights reserved.",
    primaryColor: "#b45309", currency: "BDT",
  }
}
