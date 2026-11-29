import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { getApiSession, jsonRes, errRes } from "@/lib/auth"

export async function GET(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user) return errRes("Unauthorized", 401)
  const { searchParams } = new URL(req.url)
  const mine = searchParams.get("mine")
  let where: any = {}
  if (mine === "1" && user.role === "ENGINEER") where.engineerId = user.id
  const visits = await db.siteVisit.findMany({ where, include: { engineer: true, quoteRequest: { include: { user: true } } }, orderBy: { scheduledDate: "asc" } })
  return jsonRes({ visits: visits.map((v) => ({ ...v, checklist: JSON.parse(v.checklistJson || "{}"), media: JSON.parse(v.mediaJson || "[]") })) })
}

export async function POST(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user) return errRes("Unauthorized", 401)
  const body = await req.json()
  const visitCode = "VISIT-" + Date.now().toString(36).toUpperCase()
  const visit = await db.siteVisit.create({ data: { visitCode, clientName: body.clientName || "", clientPhone: body.clientPhone || "", clientEmail: body.clientEmail || null, location: body.location || "", plotSize: body.plotSize || null, buildingType: body.buildingType || null, scheduledDate: body.scheduledDate ? new Date(body.scheduledDate) : new Date(), engineerId: body.engineerId || (user.role === "ENGINEER" ? user.id : null), vehicleType: body.vehicleType || null, vehicleFare: Number(body.vehicleFare) || 0, farePaidBy: body.farePaidBy || "CLIENT", status: body.status || "SCHEDULED", checklistJson: JSON.stringify(body.checklist || {}), measurements: body.measurements || null, soilCondition: body.soilCondition || null, roadAccess: body.roadAccess || null, utilities: body.utilities || null, boundaryNotes: body.boundaryNotes || null, report: body.report || null, mediaJson: JSON.stringify(body.media || []), createdBy: user.id }, include: { engineer: true } })
  return jsonRes({ visit: { ...visit, checklist: JSON.parse(visit.checklistJson), media: JSON.parse(visit.mediaJson) } })
}
