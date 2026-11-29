import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { createSession, hashPassword, jsonRes, errRes } from "@/lib/auth"

export async function POST(req: NextRequest) {
  try {
    const { name, email, password, phone, role } = await req.json()
    if (!name || !email || !password) return errRes("Name, email, password required", 400)
    const existing = await db.user.findUnique({ where: { email: String(email).toLowerCase() } })
    if (existing) return errRes("Email already registered", 409)
    const allowedRoles = ["CUSTOMER", "CLIENT"]
    const finalRole = allowedRoles.includes(role) ? role : "CUSTOMER"
    const hash = await hashPassword(String(password))
    const user = await db.user.create({ data: { name: String(name), email: String(email).toLowerCase(), password: hash, phone: phone ? String(phone) : null, role: finalRole } })
    await createSession(user.id)
    return jsonRes({ user: { id: user.id, email: user.email, name: user.name, role: user.role, permissions: [], phone: user.phone } })
  } catch (e: any) { return errRes(e.message || "Server error", 500) }
}
