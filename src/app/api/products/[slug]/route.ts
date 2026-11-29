import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { jsonRes } from "@/lib/auth"

export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const product = await db.product.findUnique({ where: { slug }, include: { category: true, reviews: { include: { user: true }, orderBy: { createdAt: "desc" } } } })
  if (!product || !product.active) return Response.json({ error: "Not found" }, { status: 404 })
  return jsonRes({ ...product, images: JSON.parse(product.images || "[]"), videos: JSON.parse(product.videos || "[]"), discount: product.oldPrice ? Math.round(((product.oldPrice - product.unitPrice) / product.oldPrice) * 100) : 0 })
}
