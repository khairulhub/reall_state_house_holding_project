import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { getApiSession, jsonRes, errRes, hasPermission } from "@/lib/auth"

export async function POST(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user || user.role !== "ADMIN" || !hasPermission(user, "products")) return errRes("Unauthorized", 403)
  const body = await req.json()
  const slug = body.name.toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now().toString(36)
  const product = await db.product.create({ data: { name: body.name, slug, description: body.description || "", categoryId: body.categoryId, brand: body.brand || null, grade: body.grade || null, unit: body.unit || "piece", unitPrice: Number(body.unitPrice) || 0, oldPrice: body.oldPrice ? Number(body.oldPrice) : null, stock: Number(body.stock) || 0, images: JSON.stringify(body.images || []), videos: JSON.stringify(body.videos || []) } })
  return jsonRes({ product })
}

export async function PUT(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user || user.role !== "ADMIN" || !hasPermission(user, "products")) return errRes("Unauthorized", 403)
  const body = await req.json()
  const { id, ...data } = body
  if (data.images) data.images = JSON.stringify(data.images)
  if (data.videos) data.videos = JSON.stringify(data.videos)
  if (data.unitPrice) data.unitPrice = Number(data.unitPrice)
  if (data.stock !== undefined) data.stock = Number(data.stock)
  const product = await db.product.update({ where: { id }, data })
  return jsonRes({ product })
}

export async function DELETE(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user || user.role !== "ADMIN" || !hasPermission(user, "products")) return errRes("Unauthorized", 403)
  const { searchParams } = new URL(req.url)
  const id = searchParams.get("id")
  if (!id) return errRes("id required", 400)
  await db.product.update({ where: { id }, data: { active: false } })
  return jsonRes({ ok: true })
}
