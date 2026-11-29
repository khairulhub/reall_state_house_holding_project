import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { getApiSession, jsonRes, errRes } from "@/lib/auth"

export async function GET(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const project = await db.project.findUnique({
    where: { id },
    include: {
      client: true,
      stages: { orderBy: { order: "asc" } },
      payments: { orderBy: { dueDate: "asc" } },
      orders: { include: { items: { include: { product: true } } }, orderBy: { createdAt: "desc" } },
      materialLogs: { include: { product: true }, orderBy: { createdAt: "desc" } },
      messages: { include: { sender: true }, orderBy: { createdAt: "asc" } },
    },
  })
  if (!project) return errRes("Not found", 404)
  return jsonRes({ ...project, stages: project.stages.map((s) => ({ ...s, media: JSON.parse(s.mediaJson || "[]") })) })
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const user = await getApiSession(req)
  if (!user) return errRes("Unauthorized", 401)
  const { id } = await params
  const body = await req.json()

  if (body.action === "addMessage") {
    const msg = await db.message.create({ data: { projectId: id, senderId: user.id, text: body.text }, include: { sender: true } })
    return jsonRes({ message: msg })
  }

  if (body.action === "createStage") {
    if (user.role !== "ADMIN" && user.role !== "ENGINEER") return errRes("Unauthorized", 403)
    const maxOrder = await db.projectStage.aggregate({ where: { projectId: id }, _max: { order: true } })
    const stage = await db.projectStage.create({ data: { projectId: id, name: body.name || "New Stage", order: (maxOrder._max.order || 0) + 1, floor: body.floor || null, status: body.status || "NOT_STARTED", progress: 0, plannedCost: Number(body.plannedCost) || 0, plannedStart: body.plannedStart ? new Date(body.plannedStart) : null, plannedEnd: body.plannedEnd ? new Date(body.plannedEnd) : null, notes: body.notes || null, assignedTo: body.assignedTo || null } })
    return jsonRes({ stage })
  }

  if (body.action === "updateStage") {
    const stage = await db.projectStage.findUnique({ where: { id: body.stageId } })
    if (!stage) return errRes("Stage not found", 404)
    const data: any = {}
    if (body.status) data.status = body.status
    if (body.progress !== undefined) data.progress = Number(body.progress)
    if (body.actualCost !== undefined) data.actualCost = Number(body.actualCost)
    if (body.notes !== undefined) data.notes = body.notes
    if (body.name !== undefined) data.name = body.name
    if (body.floor !== undefined) data.floor = body.floor
    if (body.plannedCost !== undefined) data.plannedCost = Number(body.plannedCost)
    if (body.plannedStart !== undefined) data.plannedStart = body.plannedStart ? new Date(body.plannedStart) : null
    if (body.plannedEnd !== undefined) data.plannedEnd = body.plannedEnd ? new Date(body.plannedEnd) : null
    if (body.actualStart !== undefined) data.actualStart = body.actualStart ? new Date(body.actualStart) : null
    if (body.actualEnd !== undefined) data.actualEnd = body.actualEnd ? new Date(body.actualEnd) : null
    if (body.assignedTo !== undefined) data.assignedTo = body.assignedTo || null
    if (body.media) { const existing = JSON.parse(stage.mediaJson || "[]"); existing.push(...body.media); data.mediaJson = JSON.stringify(existing) }
    const updated = await db.projectStage.update({ where: { id: body.stageId }, data })
    const stages = await db.projectStage.findMany({ where: { projectId: id } })
    if (stages.length) { const avg = stages.reduce((s, st) => s + st.progress, 0) / stages.length; await db.project.update({ where: { id }, data: { progress: Math.round(avg) } }) }
    return jsonRes({ stage: updated })
  }

  if (body.action === "deleteStage") {
    if (user.role !== "ADMIN" && user.role !== "ENGINEER") return errRes("Unauthorized", 403)
    await db.projectStage.delete({ where: { id: body.stageId } })
    const stages = await db.projectStage.findMany({ where: { projectId: id }, orderBy: { order: "asc" } })
    for (let i = 0; i < stages.length; i++) { await db.projectStage.update({ where: { id: stages[i].id }, data: { order: i + 1 } }) }
    return jsonRes({ ok: true })
  }

  if (user.role !== "ADMIN") return errRes("Unauthorized", 403)
  const data: any = {}
  if (body.name) data.name = body.name
  if (body.totalEstimate !== undefined) data.totalEstimate = Number(body.totalEstimate)
  if (body.status) data.status = body.status
  if (body.startDate) data.startDate = new Date(body.startDate)
  if (body.expectedEnd) data.expectedEnd = new Date(body.expectedEnd)
  const project = await db.project.update({ where: { id }, data })
  return jsonRes({ project })
}
