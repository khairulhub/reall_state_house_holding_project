import { db } from "./db"
import bcrypt from "bcryptjs"
import { cookies } from "next/headers"
import type { Role } from "@prisma/client"

export interface SessionUser {
  id: string
  email: string
  name: string
  role: Role
  permissions: string[]
  phone?: string | null
  avatar?: string | null
}

const SESSION_COOKIE = "bh_session"
const SESSION_HEADER = "x-bh-session"

function encode(id: string): string {
  return Buffer.from(id).toString("base64url")
}
function decode(token: string): string | null {
  try {
    return Buffer.from(token, "base64url").toString("utf8")
  } catch {
    return null
  }
}

export async function createSession(userId: string) {
  const cookieStore = await cookies()
  cookieStore.set(SESSION_COOKIE, encode(userId), {
    httpOnly: true,
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  })
}

export async function clearSession() {
  const cookieStore = await cookies()
  cookieStore.delete(SESSION_COOKIE)
}

export async function getSession(): Promise<SessionUser | null> {
  const cookieStore = await cookies()
  const token = cookieStore.get(SESSION_COOKIE)?.value
  if (!token) return null
  const id = decode(token)
  if (!id) return null
  const user = await db.user.findUnique({ where: { id } })
  if (!user || !user.active) return null
  let permissions: string[] = []
  try { permissions = JSON.parse(user.permissions || "[]") } catch { permissions = [] }
  return { id: user.id, email: user.email, name: user.name, role: user.role, permissions, phone: user.phone, avatar: user.avatar }
}

export async function getApiSession(req?: Request): Promise<SessionUser | null> {
  let token: string | undefined
  if (req) { token = req.headers.get(SESSION_HEADER) || undefined }
  if (!token) {
    const cookieStore = await cookies()
    token = cookieStore.get(SESSION_COOKIE)?.value
  }
  if (!token) return null
  const id = decode(token)
  if (!id) return null
  const user = await db.user.findUnique({ where: { id } })
  if (!user || !user.active) return null
  let permissions: string[] = []
  try { permissions = JSON.parse(user.permissions || "[]") } catch { permissions = [] }
  return { id: user.id, email: user.email, name: user.name, role: user.role, permissions, phone: user.phone, avatar: user.avatar }
}

export function hasPermission(user: SessionUser | null, perm: string): boolean {
  if (!user) return false
  if (user.role !== "ADMIN") return false
  return user.permissions.includes(perm)
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash)
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 10)
}

export const ALL_PERMISSIONS = [
  { key: "dashboard", label: "Dashboard", group: "General" },
  { key: "products", label: "Product Management", group: "Catalog" },
  { key: "categories", label: "Category Management", group: "Catalog" },
  { key: "orders", label: "Order Management", group: "Sales" },
  { key: "projects", label: "Project Management", group: "Operations" },
  { key: "quotes", label: "Quote Requests", group: "Sales" },
  { key: "sitevisits", label: "Site Visits", group: "Operations" },
  { key: "users", label: "User Management", group: "Administration" },
  { key: "roles", label: "Role & Permission Management", group: "Administration" },
  { key: "dealers", label: "Dealer Management", group: "Sales" },
  { key: "finance", label: "Accounts & Finance", group: "Finance" },
  { key: "reports", label: "Reports", group: "Finance" },
  { key: "settings", label: "Settings", group: "Administration" },
  { key: "uploads", label: "File Uploads", group: "General" },
] as const

export function jsonRes(data: unknown, status = 200) {
  return Response.json(data, { status })
}

export function errRes(msg: string, status = 400) {
  return Response.json({ error: msg }, { status })
}
