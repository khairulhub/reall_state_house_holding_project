import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { getApiSession, jsonRes, errRes } from "@/lib/auth"
import { writeFile, mkdir } from "fs/promises"
import path from "path"

const ALLOWED: Record<string, string> = {
  "image/png": ".png", "image/jpeg": ".jpg", "image/webp": ".webp", "image/gif": ".gif",
  "application/pdf": ".pdf", "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet": ".xlsx",
  "application/vnd.ms-excel": ".xls", "text/csv": ".csv",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": ".docx", "application/msword": ".doc",
}

export async function POST(req: NextRequest) {
  const user = await getApiSession(req)
  if (!user) return errRes("Unauthorized", 401)
  const form = await req.formData()
  const file = form.get("file") as File | null
  const category = (form.get("category") as string) || "general"
  if (!file) return errRes("No file provided", 400)
  const ext = ALLOWED[file.type]
  if (!ext) return errRes("File type not allowed. Allowed: images, PDF, Excel, Word, CSV", 400)
  if (file.size > 10 * 1024 * 1024) return errRes("File too large (max 10MB)", 400)
  const dir = path.join(process.cwd(), "public", "uploads", category)
  await mkdir(dir, { recursive: true })
  const filename = `${Date.now()}-${Math.random().toString(36).slice(2, 8)}${ext}`
  const filepath = path.join(dir, filename)
  const bytes = await file.arrayBuffer()
  await writeFile(filepath, Buffer.from(bytes))
  const url = `/uploads/${category}/${filename}`
  const record = await db.fileUpload.create({ data: { userId: user.id, filename, originalName: file.name, mimeType: file.type, size: file.size, url, category } })
  return jsonRes({ file: record })
}

export async function GET() {
  const user = await getApiSession()
  if (!user || user.role !== "ADMIN") return errRes("Unauthorized", 403)
  const files = await db.fileUpload.findMany({ include: { user: true }, orderBy: { createdAt: "desc" }, take: 100 })
  return jsonRes({ files })
}
