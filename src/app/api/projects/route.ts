import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { getApiSession, jsonRes, errRes } from "@/lib/auth"

export async function GET(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user) return errRes("Unauthorized", 401)
  const { searchParams } = new URL(req.url)
  const mine = searchParams.get("mine")
  let where: any = {}
  if (mine === "1" && user.role === "CLIENT") where.clientId = user.id
  const projects = await db.project.findMany({ where, include: { client: true, stages: { orderBy: { order: "asc" } }, payments: { orderBy: { dueDate: "asc" } } }, orderBy: { createdAt: "desc" }, take: 50 })
  return jsonRes({ projects: projects.map((p) => ({ ...p, stages: p.stages.map((s) => ({ ...s, media: JSON.parse(s.mediaJson || "[]") })) })) })
}

export async function POST(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user || user.role !== "ADMIN") return errRes("Unauthorized", 403)
  const body = await req.json()
  const projectCode = "PRJ-" + Date.now().toString(36).toUpperCase()
  const project = await db.project.create({ data: { projectCode, name: body.name, clientId: body.clientId, buildingType: body.buildingType || "house", area: Number(body.area) || 0, floors: Number(body.floors) || 1, qualityGrade: body.qualityGrade || "STANDARD", location: body.location || "", totalEstimate: Number(body.totalEstimate) || 0, startDate: body.startDate ? new Date(body.startDate) : null, expectedEnd: body.expectedEnd ? new Date(body.expectedEnd) : null, status: "PLANNING" } })
  return jsonRes({ project })
}
