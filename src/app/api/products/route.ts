import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { jsonRes } from "@/lib/auth"

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url)
  const category = searchParams.get("category")
  const search = searchParams.get("search")
  const featured = searchParams.get("featured")
  const where: any = { active: true }
  if (category && category !== "all") {
    const cat = await db.category.findUnique({ where: { slug: category } })
    if (cat) where.categoryId = cat.id
  }
  if (search) { where.OR = [{ name: { contains: search } }, { brand: { contains: search } }, { description: { contains: search } }] }
  if (featured === "1") { where.sold = { gt: 1000 } }
  const products = await db.product.findMany({ where, include: { category: true }, orderBy: featured === "1" ? { sold: "desc" } : { createdAt: "desc" }, take: 100 })
  return jsonRes({ products: products.map((p) => ({ ...p, images: JSON.parse(p.images || "[]"), videos: JSON.parse(p.videos || "[]"), discount: p.oldPrice ? Math.round(((p.oldPrice - p.unitPrice) / p.oldPrice) * 100) : 0 })) })
}
