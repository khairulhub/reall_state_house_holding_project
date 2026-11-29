import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { getApiSession, jsonRes, errRes } from "@/lib/auth"

export async function GET(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user) return errRes("Unauthorized", 401)
  const { searchParams } = new URL(req.url)
  const mine = searchParams.get("mine")
  const projectId = searchParams.get("projectId")
  let where: any = {}
  if (mine === "1") where.userId = user.id
  if (projectId) where.projectId = projectId
  const payments = await db.payment.findMany({ where, include: { user: true, project: true }, orderBy: { createdAt: "desc" }, take: 200 })
  return jsonRes({ payments })
}

export async function POST(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user || user.role !== "ADMIN") return errRes("Unauthorized", 403)
  const body = await req.json()
  const paymentNo = "PAY-" + Date.now().toString(36).toUpperCase()
  const payment = await db.payment.create({ data: { paymentNo, userId: body.userId, projectId: body.projectId || null, orderId: body.orderId || null, amount: Number(body.amount) || 0, type: body.type || "INSTALLMENT", method: body.method || "CASH", status: body.status || "PAID", dueDate: body.dueDate ? new Date(body.dueDate) : null, paidDate: body.paidDate ? new Date(body.paidDate) : null, notes: body.notes || null, attachment: body.attachment || null }, include: { user: true, project: true } })
  if (payment.status === "PAID" && body.projectId) { await db.project.update({ where: { id: body.projectId }, data: { totalPaid: { increment: Number(body.amount) || 0 } } }) }
  return jsonRes({ payment })
}

export async function PUT(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user || user.role !== "ADMIN") return errRes("Unauthorized", 403)
  const body = await req.json()
  const { id, ...data } = body
  if (data.amount) data.amount = Number(data.amount)
  if (data.dueDate) data.dueDate = new Date(data.dueDate)
  if (data.paidDate) data.paidDate = new Date(data.paidDate)
  const payment = await db.payment.update({ where: { id }, data, include: { user: true, project: true } })
  return jsonRes({ payment })
}
