import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { createSession, verifyPassword, jsonRes, errRes } from "@/lib/auth"

export async function POST(req: NextRequest) {
  try {
    const { email, password } = await req.json()
    if (!email || !password) return errRes("Email and password required", 400)
    const user = await db.user.findUnique({ where: { email: String(email).toLowerCase() } })
    if (!user) return errRes("Invalid email or password", 401)
    if (!user.active) return errRes("Account disabled", 403)
    const ok = await verifyPassword(String(password), user.password)
    if (!ok) return errRes("Invalid email or password", 401)
    await createSession(user.id)
    let permissions: string[] = []
    try { permissions = JSON.parse(user.permissions || "[]") } catch {}
    return jsonRes({ user: { id: user.id, email: user.email, name: user.name, role: user.role, permissions, phone: user.phone, avatar: user.avatar } })
  } catch (e: any) { return errRes(e.message || "Server error", 500) }
}
