import { db } from "@/lib/db"
import { getApiSession, jsonRes, errRes } from "@/lib/auth"

export async function GET() {
  const user = await getApiSession()
  const counts: any = {}
  if (user) {
    if (user.role === "CUSTOMER") {
      counts.orders = await db.order.count({ where: { userId: user.id } })
      counts.pendingOrders = await db.order.count({ where: { userId: user.id, status: { in: ["PENDING", "PROCESSING", "DISPATCHED"] } } })
    }
    if (user.role === "CLIENT") {
      const projects = await db.project.findMany({ where: { clientId: user.id }, select: { id: true, totalEstimate: true, totalPaid: true } })
      counts.projects = projects.length
      counts.totalEstimate = projects.reduce((s, p) => s + p.totalEstimate, 0)
      counts.totalPaid = projects.reduce((s, p) => s + p.totalPaid, 0)
      counts.due = counts.totalEstimate - counts.totalPaid
      const projectIds = projects.map((p) => p.id)
      const dues = await db.payment.findMany({ where: { projectId: { in: projectIds }, status: "UNPAID" } })
      counts.installmentsDue = dues.reduce((s, p) => s + p.amount, 0)
    }
    if (user.role === "ADMIN") {
      counts.totalSales = await db.order.aggregate({ where: { paymentStatus: "PAID" }, _sum: { total: true } })
      counts.pendingOrders = await db.order.count({ where: { status: { in: ["PENDING", "CONFIRMED"] } } })
      counts.activeProjects = await db.project.count({ where: { status: "ACTIVE" } })
      counts.lowStock = await db.product.count({ where: { stock: { lt: 100 }, active: true } })
      counts.pendingQuotes = await db.quoteRequest.count({ where: { status: { in: ["REQUESTED", "QUOTE_SENT"] } } })
      counts.totalUsers = await db.user.count()
      counts.totalProducts = await db.product.count({ where: { active: true } })
    }
  }
  return jsonRes({ user, counts })
}
