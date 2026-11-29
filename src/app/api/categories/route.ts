import { db } from "@/lib/db"
import { jsonRes } from "@/lib/auth"

export async function GET() {
  const cats = await db.category.findMany({ orderBy: { name: "asc" } })
  return jsonRes({ categories: cats })
}
