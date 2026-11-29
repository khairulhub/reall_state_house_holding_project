"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { useApp } from "@/lib/store"
import { FEATURED_PROJECTS } from "@/lib/projects-data"
import { formatBDT } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { MapPin, Building2, ArrowRight, Clock, DollarSign, Star, Maximize } from "lucide-react"
import { cn } from "@/lib/utils"
import Image from "next/image"

const FILTERS = ["All", "Completed", "Ongoing", "Residential", "Commercial", "Duplex"] as const

export function ProjectsPage() {
  const { setView, openProject } = useApp()
  const [filter, setFilter] = useState<string>("All")

  const filtered = FEATURED_PROJECTS.filter((p) => {
    if (filter === "All") return true
    if (filter === "Completed") return p.status === "completed"
    if (filter === "Ongoing") return p.status === "ongoing"
    return p.type === filter
  })

  return (
    <div className="bg-background">
      <div className="relative h-[30vh] sm:h-[35vh] overflow-hidden">
        <Image src="/hero-house.png" alt="Our Projects" fill className="object-cover" unoptimized priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/50 to-black/30" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center px-4">
            <motion.h1 initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }} className="text-3xl sm:text-4xl font-bold text-white">Our Projects</motion.h1>
            <p className="text-white/70 mt-2 max-w-xl mx-auto text-sm sm:text-base">Explore our completed and ongoing construction projects across Bangladesh</p>
          </div>
        </div>
      </div>
      <div className="container mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-2 mb-8 justify-center">
          {FILTERS.map((f) => (
            <button key={f} onClick={() => setFilter(f)} className={cn("px-4 py-2 rounded-full text-sm font-medium transition border", filter === f ? "bg-primary text-primary-foreground border-primary" : "bg-card text-muted-foreground border-border hover:border-primary/50 hover:text-foreground")}>{f}</button>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((project, i) => (
            <motion.div key={project.id} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.4, delay: i * 0.1 }}>
              <Card className="overflow-hidden cursor-pointer group hover:shadow-xl transition-all duration-300 border-0 shadow-md" onClick={() => openProject(project.id)}>
                <div className="relative aspect-[4/3] overflow-hidden">
                  <Image src={project.coverImage} alt={project.title} fill className="object-cover group-hover:scale-105 transition-transform duration-500" unoptimized />
                  <div className="absolute top-3 left-3 flex gap-2">
                    <Badge className={project.status === "completed" ? "bg-green-500 hover:bg-green-600" : "bg-amber-500 hover:bg-amber-600"}>{project.status === "completed" ? "Completed" : "Ongoing"}</Badge>
                    <Badge variant="secondary">{project.type}</Badge>
                  </div>
                  <div className="absolute top-3 right-3 flex items-center gap-1 bg-black/50 backdrop-blur rounded-full px-2.5 py-1">
                    <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                    <span className="text-white text-xs font-medium">{project.rating}</span>
                    <span className="text-white/50 text-xs">({project.ratingCount})</span>
                  </div>
                </div>
                <CardContent className="p-4 space-y-3">
                  <div>
                    <h3 className="font-bold text-lg group-hover:text-primary transition">{project.title}</h3>
                    <p className="text-sm text-muted-foreground flex items-center gap-1 mt-1"><MapPin className="h-3.5 w-3.5" /> {project.location}</p>
                  </div>
                  <p className="text-sm text-muted-foreground line-clamp-2">{project.description}</p>
                  <div className="grid grid-cols-2 gap-2 pt-2 border-t">
                    <div className="flex items-center gap-1.5 text-xs"><Maximize className="h-3.5 w-3.5 text-muted-foreground" /><span className="text-muted-foreground">Area:</span><span className="font-medium">{project.area}</span></div>
                    <div className="flex items-center gap-1.5 text-xs"><Building2 className="h-3.5 w-3.5 text-muted-foreground" /><span className="text-muted-foreground">Floors:</span><span className="font-medium">{project.floors}</span></div>
                    <div className="flex items-center gap-1.5 text-xs"><Clock className="h-3.5 w-3.5 text-muted-foreground" /><span className="text-muted-foreground">Duration:</span><span className="font-medium">{project.duration}</span></div>
                    <div className="flex items-center gap-1.5 text-xs"><DollarSign className="h-3.5 w-3.5 text-muted-foreground" /><span className="text-muted-foreground">Cost:</span><span className="font-medium text-primary">{formatBDT(project.totalCost)}</span></div>
                  </div>
                  <div className="flex items-center justify-between pt-2">
                    <span className="text-sm font-medium text-primary flex items-center gap-1 group-hover:gap-2 transition-all">View Details <ArrowRight className="h-4 w-4" /></span>
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
        <div className="mt-12 text-center">
          <div className="inline-block rounded-2xl bg-gradient-to-r from-primary to-amber-700 p-8 sm:p-10 text-white shadow-lg">
            <h2 className="text-2xl font-bold">Want to Build Something Similar?</h2>
            <p className="text-white/80 mt-2 mb-6">Get a free quote tailored to your needs</p>
            <div className="flex flex-wrap gap-3 justify-center">
              <Button size="lg" variant="secondary" onClick={() => setView("quote")}>Get a Free Quote <ArrowRight className="h-4 w-4 ml-1" /></Button>
              <Button size="lg" variant="outline" className="border-white text-white hover:bg-white/10" onClick={() => setView("estimator")}>Try Cost Estimator</Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
