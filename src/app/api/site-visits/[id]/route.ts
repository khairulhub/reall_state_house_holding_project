import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { getApiSession, jsonRes, errRes } from "@/lib/auth"

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getApiSession(req)
  if (!user) return errRes("Unauthorized", 401)
  const { id } = await params
  const visit = await db.siteVisit.findUnique({ where: { id }, include: { engineer: true, quoteRequest: { include: { user: true } } } })
  if (!visit) return errRes("Not found", 404)
  return jsonRes({ ...visit, checklist: JSON.parse(visit.checklistJson || "{}"), media: JSON.parse(visit.mediaJson || "[]") })
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getApiSession(req)
  if (!user) return errRes("Unauthorized", 401)
  const { id } = await params
  const body = await req.json()
  const data: any = {}
  if (body.clientName !== undefined) data.clientName = body.clientName
  if (body.clientPhone !== undefined) data.clientPhone = body.clientPhone
  if (body.location !== undefined) data.location = body.location
  if (body.scheduledDate !== undefined) data.scheduledDate = new Date(body.scheduledDate)
  if (body.engineerId !== undefined) data.engineerId = body.engineerId
  if (body.vehicleType !== undefined) data.vehicleType = body.vehicleType
  if (body.vehicleFare !== undefined) data.vehicleFare = Number(body.vehicleFare)
  if (body.farePaidBy !== undefined) data.farePaidBy = body.farePaidBy
  if (body.status !== undefined) data.status = body.status
  if (body.checklist !== undefined) data.checklistJson = JSON.stringify(body.checklist)
  if (body.measurements !== undefined) data.measurements = body.measurements
  if (body.soilCondition !== undefined) data.soilCondition = body.soilCondition
  if (body.roadAccess !== undefined) data.roadAccess = body.roadAccess
  if (body.utilities !== undefined) data.utilities = body.utilities
  if (body.boundaryNotes !== undefined) data.boundaryNotes = body.boundaryNotes
  if (body.report !== undefined) data.report = body.report
  if (body.media !== undefined) {
    const existing = await db.siteVisit.findUnique({ where: { id } })
    const arr = existing ? JSON.parse(existing.mediaJson || "[]") : []
    arr.push(...body.media)
    data.mediaJson = JSON.stringify(arr)
  }
  if (body.status === "COMPLETED") data.completedAt = new Date()
  const visit = await db.siteVisit.update({ where: { id }, data, include: { engineer: true } })
  return jsonRes({ visit: { ...visit, checklist: JSON.parse(visit.checklistJson || "{}"), media: JSON.parse(visit.mediaJson || "[]") } })
}

export async function DELETE(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getApiSession(req)
  if (!user || user.role !== "ADMIN") return errRes("Unauthorized", 403)
  const { id } = await params
  await db.siteVisit.delete({ where: { id } })
  return jsonRes({ ok: true })
}
