import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { getApiSession, jsonRes, errRes, hasPermission } from "@/lib/auth"

export async function GET() {
  let settings = await db.siteSetting.findUnique({ where: { id: "singleton" } })
  if (!settings) { settings = await db.siteSetting.create({ data: { id: "singleton" } }) }
  return jsonRes({ settings })
}

export async function PUT(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user || user.role !== "ADMIN" || !hasPermission(user, "settings")) return errRes("Unauthorized", 403)
  const body = await req.json()
  const data: any = {}
  const fields = ["siteName", "tagline", "logoUrl", "logoText", "heroTitle", "heroSubtitle", "heroImage", "phone", "phone2", "email", "email2", "address", "website", "facebook", "youtube", "whatsapp", "instagram", "linkedin", "footerText", "copyrightText", "primaryColor", "currency"]
  for (const f of fields) { if (body[f] !== undefined) data[f] = body[f] === "" ? null : String(body[f]) }
  let settings = await db.siteSetting.findUnique({ where: { id: "singleton" } })
  if (!settings) { settings = await db.siteSetting.create({ data: { id: "singleton", ...data } }) }
  else { settings = await db.siteSetting.update({ where: { id: "singleton" }, data }) }
  return jsonRes({ settings })
}
