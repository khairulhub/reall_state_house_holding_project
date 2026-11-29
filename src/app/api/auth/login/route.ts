import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { createSession, verifyPassword, jsonRes, errRes } from "@/lib/auth"

export async function POST(req: NextRequest) {
  try {
    const { email, password, loginType } = await req.json()
    if (!email || !password) return errRes("Email and password required", 400)
    const user = await db.user.findUnique({ where: { email: String(email).toLowerCase() } })
    if (!user) return errRes("Invalid email or password", 401)
    if (!user.active) return errRes("Account disabled", 403)
    const ok = await verifyPassword(String(password), user.password)
    if (!ok) return errRes("Invalid email or password", 401)

    // Role-restricted login: if loginType is specified, restrict which roles can login
    if (loginType === "user") {
      if (user.role !== "CUSTOMER" && user.role !== "CLIENT") {
        return errRes("This login is for customers and clients only. Admin/staff please use the staff portal.", 403)
      }
    } else if (loginType === "admin") {
      if (user.role !== "ADMIN") {
        return errRes("This login is for administrators only.", 403)
      }
    } else if (loginType === "staff") {
      if (user.role !== "ENGINEER" && user.role !== "DEALER" && user.role !== "ADMIN") {
        return errRes("This login is for staff only.", 403)
      }
    }

    await createSession(user.id)
    let permissions: string[] = []
    try { permissions = JSON.parse(user.permissions || "[]") } catch {}
    return jsonRes({
      user: { id: user.id, email: user.email, name: user.name, role: user.role, permissions, phone: user.phone, avatar: user.avatar }
    })
  } catch (e: any) {
    return errRes(e.message || "Server error", 500)
  }
}
