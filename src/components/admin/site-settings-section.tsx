"use client"

import { useState, useEffect } from "react"
import { apiGet, apiPut, apiUpload } from "@/lib/api"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar } from "@/components/ui/avatar"
import { Building2, Upload, Save, Loader2, Image as ImageIcon, Phone, Mail, Globe, Share2, Home } from "lucide-react"
import { toast } from "sonner"
import type { SiteSettings } from "@/lib/use-settings"

export function SiteSettingsSection() {
  const [settings, setSettings] = useState<SiteSettings | null>(null)
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [uploadingLogo, setUploadingLogo] = useState(false)

  useEffect(() => {
    apiGet<{ settings: SiteSettings }>("/api/settings")
      .then((res) => setSettings(res.settings))
      .catch(() => toast.error("Failed to load settings"))
      .finally(() => setLoading(false))
  }, [])

  function update<K extends keyof SiteSettings>(key: K, value: SiteSettings[K]) {
    setSettings((prev) => prev ? { ...prev, [key]: value } : prev)
  }

  async function handleLogoUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    setUploadingLogo(true)
    try {
      const res = await apiUpload("/api/uploads", file, "logo")
      update("logoUrl", res.file.url)
      toast.success("Logo uploaded. Click Save to apply.")
    } catch (err: any) {
      toast.error(err.message)
    } finally {
      setUploadingLogo(false)
    }
  }

  async function handleHeroImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    if (!file) return
    try {
      const res = await apiUpload("/api/uploads", file, "hero")
      update("heroImage", res.file.url)
      toast.success("Hero image uploaded. Click Save to apply.")
    } catch (err: any) {
      toast.error(err.message)
    }
  }

  async function save() {
    if (!settings) return
    setSaving(true)
    try {
      await apiPut("/api/settings", settings)
      toast.success("Site settings saved successfully")
    } catch (err: any) {
      toast.error(err.message)
    } finally {
      setSaving(false)
    }
  }

  if (loading || !settings) {
    return (
      <div className="space-y-4">
        {[0, 1, 2].map((i) => <div key={i} className="h-48 rounded-lg border bg-muted/30 animate-pulse" />)}
      </div>
    )
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl font-bold">Site Settings</h2>
          <p className="text-sm text-muted-foreground">Manage your website logo, text, contact info, and branding</p>
        </div>
        <Button onClick={save} disabled={saving}>
          {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
          Save All Changes
        </Button>
      </div>

      <Tabs defaultValue="branding">
        <TabsList className="grid w-full grid-cols-2 sm:grid-cols-5">
          <TabsTrigger value="branding">Branding</TabsTrigger>
          <TabsTrigger value="hero">Hero Section</TabsTrigger>
          <TabsTrigger value="contact">Contact</TabsTrigger>
          <TabsTrigger value="social">Social Links</TabsTrigger>
          <TabsTrigger value="footer">Footer</TabsTrigger>
        </TabsList>

        <TabsContent value="branding" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2"><Building2 className="h-4 w-4" /> Logo & Brand Identity</CardTitle>
              <CardDescription>Upload your logo and set your brand name</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center gap-4">
                <Avatar className="h-20 w-20 rounded-lg border">
                  {settings.logoUrl ? (
                    <img src={settings.logoUrl} alt="Logo" className="h-full w-full object-cover rounded-lg" />
                  ) : (
                    <div className="flex h-full w-full items-center justify-center bg-muted">
                      <ImageIcon className="h-8 w-8 text-muted-foreground" />
                    </div>
                  )}
                </Avatar>
                <div className="space-y-2">
                  <Label>Company Logo</Label>
                  <Button variant="outline" size="sm" disabled={uploadingLogo} onClick={() => document.getElementById("logo-upload")?.click()}>
                    {uploadingLogo ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Upload className="h-4 w-4 mr-2" />}
                    Upload Logo
                  </Button>
                  {settings.logoUrl && (
                    <Button variant="ghost" size="sm" onClick={() => update("logoUrl", null)}>Remove</Button>
                  )}
                  <input id="logo-upload" type="file" accept="image/*" className="hidden" onChange={handleLogoUpload} />
                </div>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Site Name</Label><Input value={settings.siteName} onChange={(e) => update("siteName", e.target.value)} /></div>
                <div className="space-y-2"><Label>Logo Text (shown in navbar)</Label><Input value={settings.logoText} onChange={(e) => update("logoText", e.target.value)} /></div>
                <div className="space-y-2 sm:col-span-2"><Label>Tagline (shown under logo)</Label><Input value={settings.tagline} onChange={(e) => update("tagline", e.target.value)} /></div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="hero" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2"><Home className="h-4 w-4" /> Homepage Hero Section</CardTitle>
              <CardDescription>Customize the main banner text on your homepage</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2"><Label>Hero Title</Label><Input value={settings.heroTitle} onChange={(e) => update("heroTitle", e.target.value)} /></div>
              <div className="space-y-2"><Label>Hero Subtitle</Label><Textarea value={settings.heroSubtitle} onChange={(e) => update("heroSubtitle", e.target.value)} rows={2} /></div>
              <div className="space-y-2">
                <Label>Hero Background Image (optional)</Label>
                <div className="flex items-center gap-3">
                  {settings.heroImage && <img src={settings.heroImage} alt="Hero" className="h-16 w-24 object-cover rounded-md border" />}
                  <Button variant="outline" size="sm" onClick={() => document.getElementById("hero-upload")?.click()}><Upload className="h-4 w-4 mr-2" /> Upload Image</Button>
                  {settings.heroImage && <Button variant="ghost" size="sm" onClick={() => update("heroImage", null)}>Remove</Button>}
                  <input id="hero-upload" type="file" accept="image/*" className="hidden" onChange={handleHeroImageUpload} />
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="contact" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2"><Phone className="h-4 w-4" /> Contact Information</CardTitle>
              <CardDescription>Update phone, email, and address shown across the site</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Primary Phone</Label><Input value={settings.phone} onChange={(e) => update("phone", e.target.value)} /></div>
                <div className="space-y-2"><Label>Secondary Phone (optional)</Label><Input value={settings.phone2 || ""} onChange={(e) => update("phone2", e.target.value)} placeholder="Optional" /></div>
                <div className="space-y-2"><Label>Primary Email</Label><Input value={settings.email} onChange={(e) => update("email", e.target.value)} /></div>
                <div className="space-y-2"><Label>Secondary Email (optional)</Label><Input value={settings.email2 || ""} onChange={(e) => update("email2", e.target.value)} placeholder="Optional" /></div>
                <div className="space-y-2 sm:col-span-2"><Label>Address</Label><Textarea value={settings.address} onChange={(e) => update("address", e.target.value)} rows={2} /></div>
                <div className="space-y-2"><Label>Website</Label><Input value={settings.website} onChange={(e) => update("website", e.target.value)} /></div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="social" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2"><Share2 className="h-4 w-4" /> Social Media Links</CardTitle>
              <CardDescription>Add your social media profile URLs (leave blank to hide)</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="space-y-2"><Label>Facebook URL</Label><Input value={settings.facebook || ""} onChange={(e) => update("facebook", e.target.value)} placeholder="https://facebook.com/..." /></div>
                <div className="space-y-2"><Label>YouTube URL</Label><Input value={settings.youtube || ""} onChange={(e) => update("youtube", e.target.value)} placeholder="https://youtube.com/..." /></div>
                <div className="space-y-2"><Label>WhatsApp URL</Label><Input value={settings.whatsapp || ""} onChange={(e) => update("whatsapp", e.target.value)} placeholder="https://wa.me/..." /></div>
                <div className="space-y-2"><Label>Instagram URL</Label><Input value={settings.instagram || ""} onChange={(e) => update("instagram", e.target.value)} placeholder="https://instagram.com/..." /></div>
                <div className="space-y-2"><Label>LinkedIn URL</Label><Input value={settings.linkedin || ""} onChange={(e) => update("linkedin", e.target.value)} placeholder="https://linkedin.com/..." /></div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="footer" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base flex items-center gap-2"><Globe className="h-4 w-4" /> Footer & Copyright</CardTitle>
              <CardDescription>Customize the footer text shown at the bottom of every page</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2"><Label>Footer Description</Label><Textarea value={settings.footerText} onChange={(e) => update("footerText", e.target.value)} rows={3} /></div>
              <div className="space-y-2"><Label>Copyright Text</Label><Input value={settings.copyrightText} onChange={(e) => update("copyrightText", e.target.value)} /><p className="text-xs text-muted-foreground">A © symbol and year are automatically prepended</p></div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>

      <div className="flex justify-end">
        <Button onClick={save} disabled={saving} size="lg">
          {saving ? <Loader2 className="h-4 w-4 mr-2 animate-spin" /> : <Save className="h-4 w-4 mr-2" />}
          Save All Changes
        </Button>
      </div>
    </div>
  )
}
