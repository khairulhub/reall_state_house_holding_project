import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { getApiSession, jsonRes, errRes, hasPermission } from "@/lib/auth"

export async function GET(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user) return errRes("Unauthorized", 401)
  const { searchParams } = new URL(req.url)
  const dealerId = searchParams.get("dealerId")
  const targetDealerId = user.role === "ADMIN" ? dealerId || undefined : user.role === "DEALER" ? user.id : null
  if (!targetDealerId) return errRes("Unauthorized", 403)
  const assignments = await db.dealerAssignment.findMany({ where: { dealerId: targetDealerId, active: true }, include: { product: true } })
  const sales = await db.dealerSale.findMany({ where: { dealerId: targetDealerId }, include: { items: { include: { product: true } } }, orderBy: { createdAt: "desc" } })
  const totalSales = sales.reduce((s, x) => s + x.total, 0)
  const totalCommission = sales.reduce((s, x) => s + x.commission, 0)
  const totalCost = sales.reduce((s, x) => s + x.dealerCost, 0)
  return jsonRes({ dealerId: targetDealerId, assignments: assignments.map((a) => ({ ...a, product: { ...a.product, images: JSON.parse(a.product.images || "[]") } })), sales, totalSales, totalCommission, totalCost, netProfit: totalSales - totalCost, salesCount: sales.length })
}

export async function POST(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user) return errRes("Unauthorized", 401)
  const body = await req.json()
  if (body.action === "assignProduct") {
    if (user.role !== "ADMIN" || !hasPermission(user, "dealers")) return errRes("Unauthorized", 403)
    const existing = await db.dealerAssignment.findUnique({ where: { dealerId_productId: { dealerId: body.dealerId, productId: body.productId } } })
    if (existing) { const updated = await db.dealerAssignment.update({ where: { id: existing.id }, data: { dealerPrice: Number(body.dealerPrice) || 0, commissionPct: Number(body.commissionPct) || 0, active: true } }); return jsonRes({ assignment: updated }) }
    const assignment = await db.dealerAssignment.create({ data: { dealerId: body.dealerId, productId: body.productId, dealerPrice: Number(body.dealerPrice) || 0, commissionPct: Number(body.commissionPct) || 0 } })
    return jsonRes({ assignment })
  }
  if (body.action === "removeAssignment") {
    if (user.role !== "ADMIN" || !hasPermission(user, "dealers")) return errRes("Unauthorized", 403)
    await db.dealerAssignment.update({ where: { id: body.assignmentId }, data: { active: false } })
    return jsonRes({ ok: true })
  }
  if (body.action === "createSale") {
    const dealerId = user.role === "DEALER" ? user.id : body.dealerId
    if (!dealerId) return errRes("Dealer ID required", 400)
    const { items, customerName, customerPhone, paymentMethod, notes } = body
    if (!items?.length) return errRes("Items required", 400)
    const assignments = await db.dealerAssignment.findMany({ where: { dealerId, active: true }, include: { product: true } })
    let subtotal = 0; let dealerCost = 0; const saleItems: any[] = []
    for (const it of items) {
      const a = assignments.find((x) => x.productId === it.productId)
      if (!a) return errRes(`Product ${it.productId} not assigned to this dealer`, 400)
      const qty = Number(it.quantity) || 0; const unitPrice = Number(it.unitPrice) || a.dealerPrice; const cost = a.dealerPrice * qty; const total = unitPrice * qty
      subtotal += total; dealerCost += cost
      saleItems.push({ productId: it.productId, quantity: qty, unitPrice, dealerCost: cost, total })
    }
    const commission = Math.round((subtotal - dealerCost) * 100) / 100
    const saleNo = "DS-" + Date.now().toString(36).toUpperCase()
    const sale = await db.dealerSale.create({ data: { saleNo, dealerId, customerName: customerName || "Walk-in Customer", customerPhone: customerPhone || null, subtotal, dealerCost, commission, total: subtotal, paymentMethod: paymentMethod || "CASH", notes: notes || null, items: { create: saleItems } }, include: { items: { include: { product: true } } } })
    return jsonRes({ sale })
  }
  return errRes("Unknown action", 400)
}
