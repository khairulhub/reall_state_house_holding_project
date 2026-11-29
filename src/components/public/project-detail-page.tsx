"use client"

import { useState } from "react"
import { useApp } from "@/lib/store"
import { FEATURED_PROJECTS } from "@/lib/projects-data"
import { formatBDT } from "@/lib/api"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Progress } from "@/components/ui/progress"
import { Separator } from "@/components/ui/separator"
import {
  ArrowLeft, MapPin, Maximize, Building2, BedDouble, Bath, Calendar,
  DollarSign, Clock, CheckCircle2, Circle, Loader2, Star, Package,
  Layers, ShieldCheck, Phone,
} from "lucide-react"
import { cn } from "@/lib/utils"
import Image from "next/image"

export function ProjectDetailPage() {
  const { activeProjectId, setView } = useApp()
  const project = FEATURED_PROJECTS.find((p) => p.id === activeProjectId) || FEATURED_PROJECTS[0]
  const [activeImage, setActiveImage] = useState(0)

  if (!project) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <p className="text-muted-foreground">Project not found.</p>
        <Button onClick={() => setView("projects")} className="mt-4">Back to Projects</Button>
      </div>
    )
  }

  const completedStages = project.stages.filter((s) => s.status === "completed").length
  const progressPct = Math.round((completedStages / project.stages.length) * 100)

  return (
    <div className="bg-background">
      {/* Hero banner */}
      <div className="relative h-[40vh] sm:h-[50vh] overflow-hidden">
        <Image src={project.coverImage} alt={project.title} fill className="object-cover" unoptimized priority />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-black/20" />
        <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-10">
          <div className="container mx-auto">
            <button onClick={() => setView("projects")} className="flex items-center gap-2 text-white/80 hover:text-white mb-4 transition text-sm">
              <ArrowLeft className="h-4 w-4" /> Back to Projects
            </button>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <Badge className={project.status === "completed" ? "bg-green-500" : "bg-amber-500"}>
                    {project.status === "completed" ? "Completed" : "Ongoing"}
                  </Badge>
                  <Badge variant="secondary">{project.type}</Badge>
                  <Badge variant="outline" className="text-white border-white/30">{project.quality}</Badge>
                </div>
                <h1 className="text-3xl sm:text-4xl font-bold text-white">{project.title}</h1>
                <p className="text-white/70 mt-2 flex items-center gap-1.5">
                  <MapPin className="h-4 w-4" /> {project.location}
                </p>
              </div>
              <div className="flex items-center gap-1 bg-white/10 backdrop-blur rounded-lg px-4 py-2">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className={cn("h-4 w-4", i <= Math.round(project.rating) ? "text-amber-400 fill-amber-400" : "text-white/30")} />
                ))}
                <span className="text-white text-sm ml-1 font-medium">{project.rating}</span>
                <span className="text-white/50 text-xs ml-1">({project.ratingCount})</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="container mx-auto px-4 py-8">
        {/* Quick stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3 mb-8">
          <StatCard icon={DollarSign} label="Total Cost" value={formatBDT(project.totalCost)} />
          <StatCard icon={Clock} label="Duration" value={project.duration} />
          <StatCard icon={Maximize} label="Area" value={project.area} />
          <StatCard icon={Building2} label="Floors" value={String(project.floors)} />
          {project.bedrooms && <StatCard icon={BedDouble} label="Bedrooms" value={String(project.bedrooms)} />}
          {project.bathrooms && <StatCard icon={Bath} label="Bathrooms" value={String(project.bathrooms)} />}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Gallery + Description */}
          <div className="lg:col-span-2 space-y-6">
            {/* Image gallery */}
            <Card>
              <CardContent className="p-0">
                <div className="relative aspect-video overflow-hidden rounded-t-lg">
                  <Image src={project.images[activeImage]} alt={`${project.title} - Image ${activeImage + 1}`} fill className="object-cover" unoptimized />
                </div>
                <div className="flex gap-2 p-3 overflow-x-auto">
                  {project.images.map((img, i) => (
                    <button key={i} onClick={() => setActiveImage(i)} className={cn("relative w-24 h-16 rounded-md overflow-hidden flex-shrink-0 border-2 transition", i === activeImage ? "border-primary" : "border-transparent opacity-60 hover:opacity-100")}>
                      <Image src={img} alt="" fill className="object-cover" unoptimized />
                    </button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Description */}
            <Card>
              <CardHeader><CardTitle className="text-lg">About This Project</CardTitle></CardHeader>
              <CardContent>
                <p className="text-sm text-muted-foreground leading-relaxed">{project.longDescription}</p>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  <InfoRow label="Start Date" value={project.startDate} icon={Calendar} />
                  <InfoRow label="End Date" value={project.endDate} icon={Calendar} />
                  <InfoRow label="Quality Grade" value={project.quality} icon={ShieldCheck} />
                  <InfoRow label="Project Type" value={project.type} icon={Building2} />
                </div>
              </CardContent>
            </Card>

            {/* Tabs: Stages | Materials | Reviews */}
            <Tabs defaultValue="stages">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="stages">Construction Stages</TabsTrigger>
                <TabsTrigger value="materials">Materials Used</TabsTrigger>
                <TabsTrigger value="reviews">Reviews ({project.reviews.length})</TabsTrigger>
              </TabsList>

              {/* Stages */}
              <TabsContent value="stages" className="mt-4">
                <Card>
                  <CardContent className="p-4">
                    <div className="mb-4">
                      <div className="flex items-center justify-between text-sm mb-2">
                        <span className="font-medium">Overall Progress</span>
                        <span className="text-primary font-bold">{progressPct}%</span>
                      </div>
                      <Progress value={progressPct} className="h-2" />
                      <p className="text-xs text-muted-foreground mt-1">{completedStages} of {project.stages.length} stages completed</p>
                    </div>
                    <Separator className="mb-4" />
                    <div className="space-y-3">
                      {project.stages.map((stage, i) => (
                        <div key={i} className="flex items-start gap-3">
                          <div className="mt-0.5">
                            {stage.status === "completed" ? <CheckCircle2 className="h-5 w-5 text-green-600" />
                            : stage.status === "in-progress" ? <Loader2 className="h-5 w-5 text-amber-500 animate-spin" />
                            : <Circle className="h-5 w-5 text-muted-foreground" />}
                          </div>
                          <div className="flex-1 min-w-0">
                            <div className="flex items-center justify-between gap-2">
                              <span className={cn("text-sm font-medium", stage.status === "pending" && "text-muted-foreground")}>{stage.name}</span>
                              <span className="text-sm font-semibold text-primary whitespace-nowrap">{formatBDT(stage.cost)}</span>
                            </div>
                            <div className="flex items-center gap-3 text-xs text-muted-foreground mt-0.5">
                              <span className="flex items-center gap-1"><Clock className="h-3 w-3" /> {stage.duration}</span>
                              <Badge variant="outline" className={cn("text-xs capitalize", stage.status === "completed" && "border-green-300 text-green-700", stage.status === "in-progress" && "border-amber-300 text-amber-700", stage.status === "pending" && "border-gray-300 text-gray-500")}>
                                {stage.status.replace("-", " ")}
                              </Badge>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                    <Separator className="my-4" />
                    <div className="flex items-center justify-between font-semibold">
                      <span>Total Construction Cost</span>
                      <span className="text-primary text-lg">{formatBDT(project.totalCost)}</span>
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Materials */}
              <TabsContent value="materials" className="mt-4">
                <Card>
                  <CardContent className="p-0">
                    <table className="w-full text-sm">
                      <thead className="bg-muted/50 border-b">
                        <tr>
                          <th className="text-left font-medium p-3">Material</th>
                          <th className="text-right font-medium p-3 hidden sm:table-cell">Quantity</th>
                          <th className="text-right font-medium p-3">Cost</th>
                        </tr>
                      </thead>
                      <tbody>
                        {project.materials.map((m, i) => (
                          <tr key={i} className="border-b last:border-0 hover:bg-muted/30">
                            <td className="p-3">
                              <div className="flex items-center gap-2">
                                <Package className="h-4 w-4 text-muted-foreground" />
                                <span className="font-medium">{m.name}</span>
                              </div>
                            </td>
                            <td className="p-3 text-right text-muted-foreground hidden sm:table-cell">{m.quantity} {m.unit}</td>
                            <td className="p-3 text-right font-medium">{formatBDT(m.cost)}</td>
                          </tr>
                        ))}
                      </tbody>
                      <tfoot className="bg-muted/30 border-t-2">
                        <tr>
                          <td className="p-3 font-semibold" colSpan={2}>Total Material Cost</td>
                          <td className="p-3 text-right font-bold text-primary">{formatBDT(project.materials.reduce((s, m) => s + m.cost, 0))}</td>
                        </tr>
                      </tfoot>
                    </table>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* Reviews */}
              <TabsContent value="reviews" className="mt-4">
                <Card>
                  <CardContent className="p-4 space-y-4">
                    <div className="flex items-center gap-4 pb-4 border-b">
                      <div className="text-center">
                        <div className="text-3xl font-bold">{project.rating}</div>
                        <div className="flex items-center gap-0.5 mt-1">
                          {[1, 2, 3, 4, 5].map((i) => (<Star key={i} className={cn("h-3 w-3", i <= Math.round(project.rating) ? "text-amber-400 fill-amber-400" : "text-gray-300")} />))}
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">{project.ratingCount} reviews</div>
                      </div>
                      <div className="flex-1 space-y-1">
                        {[5, 4, 3, 2, 1].map((star) => {
                          const count = project.reviews.filter((r) => r.rating === star).length
                          const pct = project.reviews.length > 0 ? (count / project.reviews.length) * 100 : 0
                          return (
                            <div key={star} className="flex items-center gap-2 text-xs">
                              <span className="w-3 text-muted-foreground">{star}</span>
                              <Star className="h-3 w-3 text-amber-400 fill-amber-400" />
                              <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
                                <div className="h-full bg-amber-400 rounded-full" style={{ width: `${pct}%` }} />
                              </div>
                              <span className="text-muted-foreground w-4">{count}</span>
                            </div>
                          )
                        })}
                      </div>
                    </div>
                    {project.reviews.map((review) => (
                      <div key={review.id} className="space-y-2">
                        <div className="flex items-center gap-3">
                          <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary font-semibold text-sm">{review.name.charAt(0)}</div>
                          <div className="flex-1">
                            <div className="flex items-center gap-2">
                              <span className="font-medium text-sm">{review.name}</span>
                              <Badge variant="secondary" className="text-xs">{review.role}</Badge>
                            </div>
                            <div className="flex items-center gap-1 mt-0.5">
                              {[1, 2, 3, 4, 5].map((i) => (<Star key={i} className={cn("h-3 w-3", i <= review.rating ? "text-amber-400 fill-amber-400" : "text-gray-300")} />))}
                              <span className="text-xs text-muted-foreground ml-1">{review.date}</span>
                            </div>
                          </div>
                        </div>
                        <p className="text-sm text-muted-foreground pl-13 ml-13">{review.comment}</p>
                        {review !== project.reviews[project.reviews.length - 1] && <Separator className="mt-3" />}
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>

          {/* Right: Sidebar */}
          <div className="space-y-4">
            <Card className="sticky top-20">
              <CardHeader><CardTitle className="text-base">Project Summary</CardTitle></CardHeader>
              <CardContent className="space-y-3">
                <SummaryRow label="Total Cost" value={formatBDT(project.totalCost)} highlight />
                <SummaryRow label="Duration" value={project.duration} />
                <SummaryRow label="Area" value={project.area} />
                <SummaryRow label="Floors" value={String(project.floors)} />
                <SummaryRow label="Bedrooms" value={String(project.bedrooms || "-")} />
                <SummaryRow label="Bathrooms" value={String(project.bathrooms || "-")} />
                <SummaryRow label="Quality" value={project.quality} />
                <SummaryRow label="Stages" value={`${completedStages}/${project.stages.length} done`} />
                <Separator />
                <div className="pt-2">
                  <Button className="w-full mb-2" onClick={() => setView("quote")}>Request Similar Quote</Button>
                  <Button variant="outline" className="w-full" onClick={() => setView("contact")}><Phone className="h-4 w-4 mr-2" /> Contact Us</Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  )
}

function StatCard({ icon: Icon, label, value }: { icon: any; label: string; value: string }) {
  return (
    <div className="rounded-lg border bg-card p-3">
      <Icon className="h-4 w-4 text-primary mb-1.5" />
      <div className="text-xs text-muted-foreground">{label}</div>
      <div className="text-sm font-bold mt-0.5">{value}</div>
    </div>
  )
}

function InfoRow({ label, value, icon: Icon }: { label: string; value: string; icon: any }) {
  return (
    <div className="flex items-center gap-2 text-sm">
      <Icon className="h-4 w-4 text-muted-foreground" />
      <span className="text-muted-foreground">{label}:</span>
      <span className="font-medium">{value}</span>
    </div>
  )
}

function SummaryRow({ label, value, highlight }: { label: string; value: string; highlight?: boolean }) {
  return (
    <div className="flex items-center justify-between text-sm">
      <span className="text-muted-foreground">{label}</span>
      <span className={cn("font-medium", highlight && "text-primary text-base font-bold")}>{value}</span>
    </div>
  )
}
