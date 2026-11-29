import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { getApiSession, jsonRes, errRes, hasPermission } from "@/lib/auth"

export async function POST(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user || user.role !== "ADMIN" || !hasPermission(user, "categories")) return errRes("Unauthorized", 403)
  const body = await req.json()
  const slug = (body.name || "").toLowerCase().replace(/[^a-z0-9]+/g, "-") + "-" + Date.now().toString(36).slice(-4)
  const cat = await db.category.create({ data: { name: body.name, slug, description: body.description || null, image: body.image || null } })
  return jsonRes({ category: cat })
}

export async function PUT(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user || user.role !== "ADMIN" || !hasPermission(user, "categories")) return errRes("Unauthorized", 403)
  const body = await req.json()
  const { id, ...data } = body
  if (data.name) data.name = String(data.name)
  if (data.description !== undefined) data.description = data.description || null
  if (data.image !== undefined) data.image = data.image || null
  const cat = await db.category.update({ where: { id }, data })
  return jsonRes({ category: cat })
}

export async function DELETE(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user || user.role !== "ADMIN" || !hasPermission(user, "categories")) return errRes("Unauthorized", 403)
  const { searchParams } = new URL(req.url)
  const id = searchParams.get("id")
  if (!id) return errRes("id required", 400)
  await db.category.delete({ where: { id } })
  return jsonRes({ ok: true })
}
