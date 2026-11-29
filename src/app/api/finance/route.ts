import { db } from "@/lib/db"
import { getApiSession, jsonRes, errRes, hasPermission } from "@/lib/auth"

export async function GET() {
  const user = await getApiSession()
  if (!user || user.role !== "ADMIN" || !hasPermission(user, "finance")) return errRes("Unauthorized", 403)
  const paidPayments = await db.payment.findMany({ where: { status: "PAID" }, include: { project: true, user: true } })
  const earnings = paidPayments.filter((p) => p.type !== "MISC_EXPENSE").reduce((s, p) => s + p.amount, 0)
  const expenses = paidPayments.filter((p) => p.type === "MISC_EXPENSE").reduce((s, p) => s + p.amount, 0)
  const dues = await db.payment.findMany({ where: { status: "UNPAID" }, include: { project: true, user: true } })
  const totalDue = dues.reduce((s, p) => s + p.amount, 0)
  const orders = await db.order.findMany({ where: { paymentStatus: "PAID" } })
  const orderRevenue = orders.reduce((s, o) => s + o.total, 0)
  const now = new Date()
  const months: { label: string; income: number; expense: number }[] = []
  for (let i = 5; i >= 0; i--) {
    const start = new Date(now.getFullYear(), now.getMonth() - i, 1)
    const end = new Date(now.getFullYear(), now.getMonth() - i + 1, 1)
    const monthPayments = paidPayments.filter((p) => { const d = p.paidDate || p.createdAt; return d >= start && d < end })
    const inc = monthPayments.filter((p) => p.type !== "MISC_EXPENSE").reduce((s, p) => s + p.amount, 0)
    const exp = monthPayments.filter((p) => p.type === "MISC_EXPENSE").reduce((s, p) => s + p.amount, 0)
    months.push({ label: start.toLocaleString("en", { month: "short" }), income: inc, expense: exp })
  }
  const pendingOrders = await db.order.count({ where: { status: { in: ["PENDING", "CONFIRMED", "PROCESSING"] } } })
  const activeProjects = await db.project.count({ where: { status: "ACTIVE" } })
  const lowStock = await db.product.count({ where: { stock: { lt: 100 }, active: true } })
  const pendingQuotes = await db.quoteRequest.count({ where: { status: { in: ["REQUESTED", "QUOTE_SENT"] } } })
  const recent = paidPayments.slice(0, 10).map((p) => ({ id: p.id, paymentNo: p.paymentNo, amount: p.amount, type: p.type, method: p.method, status: p.status, date: p.paidDate || p.createdAt, client: p.user?.name, project: p.project?.name }))
  return jsonRes({ earnings, expenses, netProfit: earnings - expenses, totalDue, orderRevenue, months, pendingOrders, activeProjects, lowStock, pendingQuotes, dues: dues.map((d) => ({ id: d.id, paymentNo: d.paymentNo, amount: d.amount, dueDate: d.dueDate, client: d.user?.name, project: d.project?.name, notes: d.notes })), recent })
}
