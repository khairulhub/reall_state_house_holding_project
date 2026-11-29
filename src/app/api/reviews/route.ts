import { NextRequest } from "next/server"
import { db } from "@/lib/db"
import { getApiSession, jsonRes } from "@/lib/auth"

export async function POST(req: NextRequest) {
  const body = await req.json()
  const { productId, rating, comment } = body
  const user = await getApiSession(req)
  if (!user) return jsonRes({ error: "Unauthorized" }, 401)
  const review = await db.review.create({ data: { userId: user.id, productId, rating: Number(rating), comment: comment || null }, include: { user: true } })
  const reviews = await db.review.findMany({ where: { productId } })
  const avg = reviews.reduce((s, r) => s + r.rating, 0) / reviews.length
  await db.product.update({ where: { id: productId }, data: { rating: Math.round(avg * 10) / 10, ratingCount: reviews.length } })
  return jsonRes({ review })
}
