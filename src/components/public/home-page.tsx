"use client"

import { useEffect, useState } from "react"
import Image from "next/image"
import { motion } from "framer-motion"
import { useApp } from "@/lib/store"
import { apiGet, formatBDT } from "@/lib/api"
import { useSettings } from "@/lib/use-settings"
import { FEATURED_PROJECTS } from "@/lib/projects-data"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Skeleton } from "@/components/ui/skeleton"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Building2, Award, Users, Package, Star, MapPin, Maximize, Clock, ArrowRight, CheckCircle2, Sparkles, Phone, ShieldCheck, Eye, Hammer } from "lucide-react"

interface Product { id: string; name: string; slug: string; brand?: string; unit: string; unitPrice: number; oldPrice?: number; discount?: number; rating?: number; ratingCount?: number; images?: string[]; category?: { name: string } }

const fadeUp = { hidden: { opacity: 0, y: 24 }, visible: { opacity: 1, y: 0 } }
const STATS = [
  { value: "250+", label: "Projects Completed", icon: Building2 },
  { value: "15+", label: "Years Experience", icon: Award },
  { value: "5000+", label: "Happy Clients", icon: Users },
  { value: "100+", label: "Material Products", icon: Package },
]
const HERO_STATS = ["250+ Projects", "15+ Years", "5000+ Clients"]
const WHY_CHOOSE = [
  { icon: ShieldCheck, title: "Transparent Pricing", desc: "Detailed BOQ and stage-wise cost breakdown. No hidden charges, ever." },
  { icon: Eye, title: "Real-time Tracking", desc: "Live photos, progress % and engineer reports for every stage of your build." },
  { icon: Package, title: "Quality Materials", desc: "Only verified brands — Holcim, Akij, Bashundhara, Tiger, BSRM and more." },
  { icon: Star, title: "Expert Team", desc: "Architects, engineers, supervisors and skilled workers under one roof." },
]
const TESTIMONIALS = [
  { name: "Rahim Uddin", role: "Homeowner", rating: 5, quote: "BuildHome BD made my dream home a reality. The transparency and quality exceeded my expectations.", color: "bg-amber-600" },
  { name: "Fatema Khan", role: "Business Owner", rating: 5, quote: "Professional team, on-time delivery, and excellent construction quality. Highly recommended!", color: "bg-rose-600" },
  { name: "Karim Sheikh", role: "Probashi Client", rating: 5, quote: "As someone living abroad, I could track every stage of my house construction remotely. Amazing service!", color: "bg-emerald-600" },
]
const FAQS = [
  { q: "How long does construction typically take?", a: "A standard 2-storey house (2000 sq ft) takes about 7-8 months. Larger projects may take 10-18 months depending on complexity." },
  { q: "Can I track my project remotely?", a: "Yes! Our platform provides real-time project tracking with photos, progress updates, and stage-by-stage details. Perfect for probashi clients." },
  { q: "What payment methods do you accept?", a: "We accept bKash, Nagad, bank transfer, and cash. Payment is structured in installments tied to construction milestones." },
  { q: "Do you provide construction materials?", a: "Yes, we have a full materials shop with cement, rods, bricks, sand, and more. You can order directly from our platform." },
  { q: "How is the cost estimated?", a: "Cost is calculated based on area, floors, quality grade, and current material prices. Use our Cost Estimator for a rough estimate." },
  { q: "Can I customize the design?", a: "Absolutely! We work with your architect or can connect you with our design team to create your perfect home." },
]

function initials(name: string) { return name.split(" ").map((p) => p[0]).slice(0, 2).join("").toUpperCase() }

export function HomePage() {
  const { setView, openProduct, openProject } = useApp()
  const { settings } = useSettings()
  const [products, setProducts] = useState<Product[]>([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    apiGet<{ products: Product[] }>("/api/products?featured=1").then((r) => setProducts(r.products || [])).catch(() => setProducts([])).finally(() => setLoading(false))
  }, [])

  const heroTitle = settings?.heroTitle || "Build Your Dream Home with Confidence"
  const heroSubtitle = settings?.heroSubtitle || "End-to-end construction services, premium building materials, and real-time project tracking — all in one platform. From foundation to finishing, we make home building transparent and stress-free."
  const titleWords = heroTitle.split(" ")
  const titleHead = titleWords.slice(0, -2).join(" ")
  const titleTail = titleWords.slice(-2).join(" ")

  return (
    <div className="bg-background">
      {/* 1. Hero Section — house image background */}
      <section className="relative flex items-center overflow-hidden min-h-[60vh] sm:min-h-[80vh]">
        <div className="absolute inset-0">
          <Image src="/hero-house.png" alt="Modern house built by BuildHome BD" fill unoptimized priority className="object-cover object-center" />
        </div>
        <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/55 to-transparent" />
        <div className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-background to-transparent" />
        <div className="container mx-auto px-4 relative z-10 py-16 sm:py-24">
          <motion.div initial="hidden" animate="visible" variants={fadeUp} transition={{ duration: 0.6 }} className="max-w-2xl">
            <Badge variant="secondary" className="mb-4 gap-1.5 bg-white/15 text-white backdrop-blur-sm border-white/20"><Sparkles className="h-3 w-3" /> Trusted by 5000+ families in Bangladesh</Badge>
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight leading-tight text-white">{titleHead} <span className="text-primary">{titleTail}</span></h1>
            <p className="mt-6 text-lg text-white/85 max-w-xl">{heroSubtitle}</p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Button size="lg" onClick={() => setView("quote")}>Get a Free Quote <ArrowRight className="h-4 w-4 ml-1" /></Button>
              <Button size="lg" variant="outline" className="bg-white/10 text-white border-white/30 hover:bg-white/20 hover:text-white" onClick={() => setView("shop")}><Package className="h-4 w-4 mr-1" /> Browse Materials</Button>
            </div>
            <div className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {HERO_STATS.map((s) => (<div key={s} className="flex items-center gap-2 text-sm font-medium text-white/90"><CheckCircle2 className="h-4 w-4 text-primary" /> {s}</div>))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. Stats Counter Section */}
      <section className="bg-slate-900 text-white">
        <div className="container mx-auto px-4 py-12 sm:py-14">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {STATS.map((stat, i) => (
              <motion.div key={stat.label} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.4, delay: i * 0.1 }} className="flex flex-col items-center text-center">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/20 text-primary mb-3"><stat.icon className="h-6 w-6" /></div>
                <div className="text-3xl sm:text-4xl font-extrabold text-primary">{stat.value}</div>
                <div className="mt-1 text-sm text-white/70">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Featured Projects — clickable cards */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div><h2 className="text-3xl sm:text-4xl font-bold">Featured Projects</h2><p className="mt-2 text-muted-foreground max-w-xl">A glimpse of homes and commercial buildings we have delivered across Bangladesh. Click any project to view full details.</p></div>
            <Button variant="outline" onClick={() => setView("projects")}>View All Projects <ArrowRight className="h-4 w-4 ml-1" /></Button>
          </div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {FEATURED_PROJECTS.map((project, i) => (
              <motion.div key={project.id} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.4, delay: i * 0.1 }}>
                <Card onClick={() => openProject(project.id)} className="group h-full overflow-hidden cursor-pointer hover:shadow-lg hover:-translate-y-1 transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring" role="button" tabIndex={0} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); openProject(project.id) } }}>
                  <div className="relative aspect-[4/3] bg-muted overflow-hidden">
                    <img src={project.coverImage} alt={project.title} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" />
                    <div className="absolute top-2 left-2 flex gap-2">
                      <Badge className="bg-primary text-primary-foreground">{project.type}</Badge>
                      <Badge className={project.status === "completed" ? "bg-green-600 text-white" : "bg-amber-500 text-white"}>{project.status === "completed" ? "Completed" : "Ongoing"}</Badge>
                    </div>
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                      <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-white/95 text-foreground text-sm font-medium px-4 py-2 rounded-full shadow-md flex items-center gap-1.5"><Eye className="h-4 w-4" /> View Details</span>
                    </div>
                  </div>
                  <CardContent className="p-4 sm:p-5">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="font-semibold text-lg leading-tight">{project.title}</h3>
                      <div className="flex items-center gap-1 text-amber-500 shrink-0"><Star className="h-4 w-4 fill-current" /><span className="text-sm font-semibold text-foreground">{project.rating}</span><span className="text-xs text-muted-foreground">({project.ratingCount})</span></div>
                    </div>
                    <div className="mt-3 space-y-1.5 text-sm text-muted-foreground">
                      <div className="flex items-center gap-2"><MapPin className="h-4 w-4 text-primary" /> {project.location}</div>
                      <div className="flex items-center gap-2"><Maximize className="h-4 w-4 text-primary" /> {project.area}</div>
                      <div className="flex items-center gap-2"><Building2 className="h-4 w-4 text-primary" /> {project.floors} Floors</div>
                      <div className="flex items-center gap-2"><Clock className="h-4 w-4 text-primary" /> {project.duration}</div>
                    </div>
                    <div className="mt-4 pt-4 border-t flex items-center justify-between">
                      <div><div className="text-xs text-muted-foreground">Total Cost</div><div className="text-lg font-bold text-primary">{formatBDT(project.totalCost)}</div></div>
                      <Button size="sm" variant="ghost" className="text-primary hover:text-primary" onClick={(e) => { e.stopPropagation(); openProject(project.id) }}>Details <ArrowRight className="h-3 w-3 ml-1" /></Button>
                    </div>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Why Choose Us */}
      <section className="py-16 sm:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12"><h2 className="text-3xl sm:text-4xl font-bold">Why Choose BuildHome BD</h2><p className="mt-3 text-muted-foreground">We combine engineering expertise with technology to give you complete control and confidence over your construction project.</p></div>
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {WHY_CHOOSE.map((f, i) => (
              <motion.div key={f.title} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.35, delay: i * 0.08 }}>
                <Card className="h-full text-center p-6 hover:shadow-md transition-shadow">
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-primary mb-3"><f.icon className="h-6 w-6" /></div>
                  <h3 className="font-semibold">{f.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{f.desc}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Featured Materials */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div><h2 className="text-3xl sm:text-4xl font-bold">Featured Materials</h2><p className="mt-2 text-muted-foreground">Best-selling construction materials, in stock and ready to dispatch.</p></div>
            <Button variant="outline" onClick={() => setView("shop")}>View all materials <ArrowRight className="h-4 w-4 ml-1" /></Button>
          </div>
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">{Array.from({ length: 4 }).map((_, i) => (<Card key={i} className="overflow-hidden"><Skeleton className="aspect-square w-full" /><CardContent className="p-4 space-y-2"><Skeleton className="h-4 w-2/3" /><Skeleton className="h-5 w-1/2" /><Skeleton className="h-9 w-full" /></CardContent></Card>))}</div>
          ) : products.length === 0 ? (
            <div className="text-center text-muted-foreground py-12">No featured materials available right now.</div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {products.slice(0, 4).map((p, i) => (
                <motion.div key={p.id} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.35, delay: i * 0.08 }}>
                  <Card className="overflow-hidden group hover:shadow-md transition-shadow h-full flex flex-col">
                    <div className="relative aspect-square bg-muted overflow-hidden">
                      {p.images?.[0] ? <img src={p.images[0]} alt={p.name} className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300" /> : <div className="flex h-full items-center justify-center text-muted-foreground"><Package className="h-10 w-10" /></div>}
                      {!!p.discount && p.discount > 0 && <Badge className="absolute top-2 left-2 bg-primary">-{p.discount}%</Badge>}
                    </div>
                    <CardContent className="p-4 flex flex-col flex-1">
                      <div className="text-xs text-muted-foreground">{p.brand || "Brand"}</div>
                      <h3 className="font-medium line-clamp-2 mt-0.5 min-h-[2.5rem]">{p.name}</h3>
                      <div className="mt-2 flex items-baseline gap-2"><span className="text-lg font-bold text-primary">{formatBDT(p.unitPrice)}</span><span className="text-xs text-muted-foreground">/ {p.unit}</span></div>
                      {!!p.oldPrice && <span className="text-xs text-muted-foreground line-through">{formatBDT(p.oldPrice)}</span>}
                      <Button size="sm" className="mt-3 w-full" onClick={() => openProduct(p.slug)}><Eye className="h-4 w-4 mr-1" /> View</Button>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* 6. Testimonials */}
      <section className="py-16 sm:py-20 bg-muted/30">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <Badge variant="secondary" className="mb-3 gap-1.5"><Star className="h-3 w-3 fill-current text-primary" /> Client Testimonials</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold">What Our Clients Say</h2>
            <p className="mt-3 text-muted-foreground">Real stories from homeowners and probashi clients who trusted us with their dream projects.</p>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {TESTIMONIALS.map((t, i) => (
              <motion.div key={t.name} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.4, delay: i * 0.1 }}>
                <Card className="h-full p-6 flex flex-col">
                  <div className="flex items-center gap-0.5 mb-3">{Array.from({ length: t.rating }).map((_, idx) => (<Star key={idx} className="h-4 w-4 fill-amber-500 text-amber-500" />))}</div>
                  <p className="text-sm text-foreground/90 leading-relaxed flex-1">&ldquo;{t.quote}&rdquo;</p>
                  <div className="mt-5 pt-5 border-t flex items-center gap-3">
                    <div className={`flex h-11 w-11 items-center justify-center rounded-full ${t.color} text-white font-semibold text-sm shrink-0`}>{initials(t.name)}</div>
                    <div><div className="font-semibold text-sm">{t.name}</div><div className="text-xs text-muted-foreground">{t.role}</div></div>
                  </div>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. FAQ */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <Badge variant="secondary" className="mb-3 gap-1.5"><Sparkles className="h-3 w-3" /> FAQ</Badge>
            <h2 className="text-3xl sm:text-4xl font-bold">Frequently Asked Questions</h2>
            <p className="mt-3 text-muted-foreground">Answers to the most common questions about our construction process and services.</p>
          </div>
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.4 }} className="max-w-3xl mx-auto">
            <Card className="p-4 sm:p-6">
              <Accordion type="single" collapsible className="w-full">
                {FAQS.map((faq, i) => (<AccordionItem key={faq.q} value={`faq-${i}`}><AccordionTrigger className="text-base font-medium text-left">{faq.q}</AccordionTrigger><AccordionContent className="text-muted-foreground leading-relaxed">{faq.a}</AccordionContent></AccordionItem>))}
              </Accordion>
            </Card>
          </motion.div>
        </div>
      </section>

      {/* 8. CTA Banner */}
      <section className="py-16 sm:py-20">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} transition={{ duration: 0.5 }} className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-primary to-amber-700 text-white p-8 sm:p-12 lg:p-16 text-center">
            <Building2 className="absolute -right-8 -bottom-8 h-48 w-48 opacity-10" />
            <Hammer className="absolute -left-6 -top-6 h-32 w-32 opacity-10" />
            <div className="relative z-10">
              <h2 className="text-3xl sm:text-4xl font-bold">Ready to Build Your Dream Home?</h2>
              <p className="mt-3 text-white/90 max-w-xl mx-auto">Get a free quote today or explore our construction materials.</p>
              <div className="mt-7 flex flex-wrap gap-3 justify-center">
                <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90" onClick={() => setView("quote")}>Get a Free Quote <ArrowRight className="h-4 w-4 ml-1" /></Button>
                <Button size="lg" variant="outline" className="bg-transparent border-white text-white hover:bg-white hover:text-primary" onClick={() => setView("shop")}><Package className="h-4 w-4 mr-1" /> Browse Materials</Button>
              </div>
              <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/80">
                <span className="flex items-center gap-1.5"><Phone className="h-4 w-4" /> {settings?.phone || "+880 1711-111111"}</span>
                <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4" /> Free Site Visit</span>
                <span className="flex items-center gap-1.5"><Award className="h-4 w-4" /> 15+ Years of Trust</span>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  )
}
