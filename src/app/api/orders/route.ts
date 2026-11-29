import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { getApiSession, jsonRes, errRes } from "@/lib/auth"

export async function GET(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user) return errRes("Unauthorized", 401)
  const { searchParams } = new URL(req.url)
  const mine = searchParams.get("mine")
  let where: any = {}
  if (mine === "1" && user.role !== "ADMIN") where.userId = user.id
  const orders = await db.order.findMany({ where, include: { items: { include: { product: true } }, user: true, project: true }, orderBy: { createdAt: "desc" }, take: 100 })
  return jsonRes({ orders: orders.map((o) => ({ ...o, items: o.items.map((it) => ({ ...it, product: { ...it.product, images: JSON.parse(it.product.images || "[]") } })) })) })
}

export async function POST(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user) return errRes("Unauthorized", 401)
  const body = await req.json()
  const { items, deliveryAddress, vehicleType, paymentMethod, projectId } = body
  if (!items?.length || !deliveryAddress) return errRes("Items and address required", 400)
  let subtotal = 0
  const productIds = items.map((i: any) => i.productId)
  const products = await db.product.findMany({ where: { id: { in: productIds } } })
  const orderItems: any[] = []
  for (const it of items) {
    const p = products.find((pr) => pr.id === it.productId)
    if (!p) continue
    const qty = Number(it.quantity) || 0
    const total = qty * p.unitPrice
    subtotal += total
    orderItems.push({ productId: p.id, quantity: qty, unitPrice: p.unitPrice, total })
  }
  const deliveryCharge = Number(body.deliveryCharge) || 0
  const total = subtotal + deliveryCharge
  const orderNumber = "ORD-" + Date.now().toString(36).toUpperCase()
  const order = await db.order.create({ data: { orderNumber, userId: user.id, projectId: projectId || null, subtotal, deliveryCharge, total, status: "PENDING", deliveryAddress, deliveryNote: body.deliveryNote || null, vehicleType: vehicleType || null, paymentMethod: paymentMethod || "COD", paymentStatus: "UNPAID", items: { create: orderItems } }, include: { items: { include: { product: true } } } })
  for (const it of orderItems) { await db.product.update({ where: { id: it.productId }, data: { stock: { decrement: it.quantity }, sold: { increment: it.quantity } } }) }
  return jsonRes({ order })
}

export async function PUT(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user || user.role !== "ADMIN") return errRes("Unauthorized", 403)
  const body = await req.json()
  const { id, status, paymentStatus } = body
  const order = await db.order.update({ where: { id }, data: { status, paymentStatus } })
  return jsonRes({ order })
}
