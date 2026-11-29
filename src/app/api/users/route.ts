import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { getApiSession, jsonRes, errRes, hasPermission, hashPassword } from "@/lib/auth"

export async function GET(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user || user.role !== "ADMIN" || !hasPermission(user, "users")) return errRes("Unauthorized", 403)
  const { searchParams } = new URL(req.url)
  const role = searchParams.get("role")
  const where: any = {}
  if (role) where.role = role
  const users = await db.user.findMany({ where, select: { id: true, email: true, name: true, role: true, phone: true, active: true, permissions: true, createdAt: true, avatar: true }, orderBy: { createdAt: "desc" } })
  return jsonRes({ users: users.map((u) => ({ ...u, permissions: JSON.parse(u.permissions || "[]") })) })
}

export async function POST(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user || user.role !== "ADMIN" || !hasPermission(user, "users")) return errRes("Unauthorized", 403)
  const body = await req.json()
  const hash = await hashPassword(body.password || "123456")
  const permissions = body.role === "ADMIN" ? (body.permissions || []) : []
  const newUser = await db.user.create({ data: { name: body.name, email: body.email.toLowerCase(), password: hash, role: body.role || "CUSTOMER", phone: body.phone || null, permissions: JSON.stringify(permissions) }, select: { id: true, email: true, name: true, role: true, phone: true, permissions: true } })
  return jsonRes({ user: { ...newUser, permissions: JSON.parse(newUser.permissions || "[]") } })
}

export async function PUT(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user) return errRes("Unauthorized", 401)
  const body = await req.json()
  const { id, ...data } = body
  if (user.role !== "ADMIN") {
    if (id !== user.id) return errRes("You can only edit your own profile", 403)
    const safe: any = {}
    if (data.name) safe.name = String(data.name)
    if (data.phone !== undefined) safe.phone = data.phone || null
    if (data.address !== undefined) safe.address = data.address || null
    if (data.avatar !== undefined) safe.avatar = data.avatar || null
    if (data.password) safe.password = await hashPassword(data.password)
    const updated = await db.user.update({ where: { id }, data: safe, select: { id: true, email: true, name: true, role: true, phone: true, address: true, avatar: true, permissions: true, active: true } })
    return jsonRes({ user: { ...updated, permissions: JSON.parse(updated.permissions || "[]") } })
  }
  if (data.name) data.name = String(data.name)
  if (data.phone !== undefined) data.phone = data.phone || null
  if (data.address !== undefined) data.address = data.address || null
  if (data.avatar !== undefined) data.avatar = data.avatar || null
  if (data.active !== undefined) data.active = Boolean(data.active)
  if (data.role) data.role = data.role
  if (data.permissions) {
    if (!hasPermission(user, "roles") && data.role === "ADMIN") return errRes("You don't have permission to manage roles", 403)
    data.permissions = JSON.stringify(data.permissions)
  }
  if (data.password) { data.password = await hashPassword(data.password) } else { delete data.password }
  const updated = await db.user.update({ where: { id }, data, select: { id: true, email: true, name: true, role: true, phone: true, address: true, avatar: true, permissions: true, active: true } })
  return jsonRes({ user: { ...updated, permissions: JSON.parse(updated.permissions || "[]") } })
}

export async function DELETE(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user || user.role !== "ADMIN" || !hasPermission(user, "users")) return errRes("Unauthorized", 403)
  const { searchParams } = new URL(req.url)
  const id = searchParams.get("id")
  if (!id) return errRes("id required", 400)
  if (id === user.id) return errRes("Cannot delete yourself", 400)
  await db.user.update({ where: { id }, data: { active: false } })
  return jsonRes({ ok: true })
}
