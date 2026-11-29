import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { getApiSession, jsonRes, errRes } from "@/lib/auth"

export async function GET() {
  const user = await getApiSession()
  if (!user) return errRes("Unauthorized", 401)
  let where: any = {}
  if (user.role !== "ADMIN") where.userId = user.id
  const quotes = await db.quoteRequest.findMany({ where, include: { user: true, project: true }, orderBy: { createdAt: "desc" } })
  return jsonRes({ quotes })
}

export async function POST(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user) return errRes("Unauthorized", 401)
  const body = await req.json()
  const requestNumber = "Q-" + Date.now().toString(36).toUpperCase()
  const targetUserId = user.role === "ADMIN" && body.userId ? body.userId : user.id
  const quote = await db.quoteRequest.create({ data: { requestNumber, userId: targetUserId, location: body.location || "", plotSize: body.plotSize || "", buildingType: body.buildingType || "house", floors: Number(body.floors) || 1, budget: body.budget || null, qualityGrade: body.qualityGrade || "STANDARD", notes: body.notes || null, status: body.status || "REQUESTED", quotedAmount: body.quotedAmount ? Number(body.quotedAmount) : null }, include: { user: true } })
  return jsonRes({ quote })
}

export async function PUT(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user || user.role !== "ADMIN") return errRes("Unauthorized", 403)
  const body = await req.json()
  const { id, ...data } = body
  const update: any = {}
  if (data.status) update.status = data.status
  if (data.quotedAmount !== undefined) update.quotedAmount = data.quotedAmount ? Number(data.quotedAmount) : null
  if (data.location !== undefined) update.location = data.location
  if (data.plotSize !== undefined) update.plotSize = data.plotSize
  if (data.buildingType !== undefined) update.buildingType = data.buildingType
  if (data.floors !== undefined) update.floors = Number(data.floors)
  if (data.budget !== undefined) update.budget = data.budget
  if (data.qualityGrade !== undefined) update.qualityGrade = data.qualityGrade
  if (data.notes !== undefined) update.notes = data.notes
  const quote = await db.quoteRequest.update({ where: { id }, data: update, include: { user: true, project: true } })
  return jsonRes({ quote })
}

export async function DELETE(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user || user.role !== "ADMIN") return errRes("Unauthorized", 403)
  const { searchParams } = new URL(req.url)
  const id = searchParams.get("id")
  if (!id) return errRes("id required", 400)
  await db.quoteRequest.delete({ where: { id } })
  return jsonRes({ ok: true })
}
