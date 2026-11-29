import { db } from "../src/lib/db"
import bcrypt from "bcryptjs"

async function main() {
  console.log("Seeding database...")

  const categories = [
    { name: "Cement", slug: "cement", description: "All types of cement for construction", image: "" },
    { name: "Rod / Rebar", slug: "rod-rebar", description: "TMT rods and rebars", image: "" },
    { name: "Brick", slug: "brick", description: "First class bricks and blocks", image: "" },
    { name: "Sand", slug: "sand", description: "River sand, pit sand", image: "" },
    { name: "Stone Chips", slug: "stone-chips", description: "Crushed stone chips", image: "" },
    { name: "Tiles", slug: "tiles", description: "Floor and wall tiles", image: "" },
    { name: "Paint", slug: "paint", description: "Interior and exterior paint", image: "" },
  ]
  const catRecords = []
  for (const c of categories) {
    const rec = await db.category.upsert({ where: { slug: c.slug }, update: {}, create: c })
    catRecords.push(rec)
  }

  const pwd = await bcrypt.hash("123456", 10)
  const adminUser = await db.user.upsert({
    where: { email: "admin@buildhome.com" }, update: {},
    create: {
      email: "admin@buildhome.com", name: "Super Admin", password: pwd, role: "ADMIN", phone: "+8801711111111",
      permissions: JSON.stringify(["dashboard","products","categories","orders","projects","sitevisits","quotes","dealers","users","roles","finance","reports","settings","uploads"]),
    },
  })
  await db.user.upsert({
    where: { email: "manager@buildhome.com" }, update: {},
    create: { email: "manager@buildhome.com", name: "Sales Manager", password: pwd, role: "ADMIN", phone: "+8801722222222", permissions: JSON.stringify(["dashboard","products","orders","quotes"]) },
  })
  const customer = await db.user.upsert({
    where: { email: "customer@buildhome.com" }, update: {},
    create: { email: "customer@buildhome.com", name: "Rahim Ahmed", password: pwd, role: "CUSTOMER", phone: "+8801733333333", address: "Banani, Dhaka" },
  })
  const client = await db.user.upsert({
    where: { email: "client@buildhome.com" }, update: {},
    create: { email: "client@buildhome.com", name: "Karim (Probashi Client)", password: pwd, role: "CLIENT", phone: "+8801744444444", address: "UAE, Dubai" },
  })
  await db.user.upsert({
    where: { email: "engineer@buildhome.com" }, update: {},
    create: { email: "engineer@buildhome.com", name: "Engr. Salam", password: pwd, role: "ENGINEER", phone: "+8801755555555" },
  })

  const products = [
    { name: "Holcim Cement 50kg", slug: "holcim-cement-50kg", categorySlug: "cement", brand: "Holcim", grade: "OPC 53", unit: "bag", unitPrice: 480, oldPrice: 520, stock: 5000, sold: 3200, description: "High quality Ordinary Portland Cement 53 grade.", rating: 4.5, ratingCount: 128 },
    { name: "Shah Cement 50kg", slug: "shah-cement-50kg", categorySlug: "cement", brand: "Shah", grade: "OPC 52.5", unit: "bag", unitPrice: 460, oldPrice: 490, stock: 8000, sold: 5100, description: "Premium quality cement.", rating: 4.6, ratingCount: 256 },
    { name: "BSRM 60 Grade Rebar 12mm", slug: "bsrm-60-grade-12mm", categorySlug: "rod-rebar", brand: "BSRM", grade: "60 Grade 12mm", unit: "ton", unitPrice: 82000, oldPrice: 85000, stock: 200, sold: 85, description: "BSRM 60 grade TMT rebar 12mm.", rating: 4.8, ratingCount: 64 },
    { name: "BSRM 60 Grade Rebar 10mm", slug: "bsrm-60-grade-10mm", categorySlug: "rod-rebar", brand: "BSRM", grade: "60 Grade 10mm", unit: "ton", unitPrice: 81500, oldPrice: 84000, stock: 180, sold: 72, description: "BSRM 60 grade TMT rebar 10mm.", rating: 4.7, ratingCount: 48 },
    { name: "First Class Red Brick", slug: "first-class-red-brick", categorySlug: "brick", brand: "Local", grade: "1st Class", unit: "piece", unitPrice: 14, oldPrice: 16, stock: 500000, sold: 320000, description: "First class burnt red bricks.", rating: 4.3, ratingCount: 312 },
    { name: "River Sand (Sylhet)", slug: "river-sand-sylhet", categorySlug: "sand", brand: "Sylhet", grade: "Coarse", unit: "cft", unitPrice: 28, oldPrice: 32, stock: 50000, sold: 28000, description: "Clean Sylhet river sand.", rating: 4.4, ratingCount: 156 },
    { name: 'Crushed Stone Chips 3/4"', slug: "stone-chips-3-4", categorySlug: "stone-chips", brand: "Local", grade: "3/4 inch", unit: "cft", unitPrice: 95, oldPrice: 105, stock: 30000, sold: 18500, description: "Hard crushed stone chips.", rating: 4.5, ratingCount: 89 },
    { name: "Porcelain Floor Tile 24x24", slug: "porcelain-floor-tile-24x24", categorySlug: "tiles", brand: "Rak", grade: "Premium", unit: "piece", unitPrice: 320, oldPrice: 380, stock: 5000, sold: 2400, description: "Rak porcelain floor tile.", rating: 4.6, ratingCount: 72 },
    { name: "Asian Paints Apex Exterior 20L", slug: "asian-apex-exterior-20l", categorySlug: "paint", brand: "Asian Paints", grade: "Exterior", unit: "piece", unitPrice: 4200, oldPrice: 4800, stock: 800, sold: 450, description: "Asian Paints Apex exterior emulsion.", rating: 4.7, ratingCount: 95 },
  ]
  for (const p of products) {
    const cat = catRecords.find((c) => c.slug === p.categorySlug)!
    await db.product.upsert({
      where: { slug: p.slug }, update: {},
      create: { name: p.name, slug: p.slug, description: p.description, categoryId: cat.id, brand: p.brand, grade: p.grade, unit: p.unit, unitPrice: p.unitPrice, oldPrice: p.oldPrice, stock: p.stock, sold: p.sold, rating: p.rating, ratingCount: p.ratingCount, images: JSON.stringify(["https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600", "https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600", "https://images.unsplash.com/photo-1597844808175-cdd9a5d7d29f?w=600"]) },
    })
  }

  const project = await db.project.create({
    data: {
      projectCode: "PRJ-2024-001", name: "3-Storey Residence - Gulshan", clientId: client.id, buildingType: "duplex", area: 3200, floors: 3, qualityGrade: "PREMIUM", location: "Gulshan 2, Dhaka", totalEstimate: 18500000, totalPaid: 9250000, progress: 45, startDate: new Date("2024-01-15"), expectedEnd: new Date("2025-02-28"), status: "ACTIVE", coverImage: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=800",
      stages: { create: [
        { name: "Land Preparation", order: 1, floor: "Ground", status: "DONE", progress: 100, plannedCost: 500000, actualCost: 480000, plannedStart: new Date("2024-01-15"), plannedEnd: new Date("2024-01-25"), actualStart: new Date("2024-01-15"), actualEnd: new Date("2024-01-23"), mediaJson: JSON.stringify([{type:"image",url:"https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600",caption:"Site clearing",date:"2024-01-16"}]) },
        { name: "Foundation", order: 2, floor: "Ground", status: "DONE", progress: 100, plannedCost: 2500000, actualCost: 2680000, plannedStart: new Date("2024-01-26"), plannedEnd: new Date("2024-03-10"), actualStart: new Date("2024-01-26"), actualEnd: new Date("2024-03-15"), mediaJson: JSON.stringify([{type:"image",url:"https://images.unsplash.com/photo-1503387762-592deb58ef4e?w=600",caption:"Footings cast",date:"2024-02-20"}]) },
        { name: "Column & Beam", order: 3, floor: "Ground", status: "IN_PROGRESS", progress: 70, plannedCost: 3200000, actualCost: 2100000, plannedStart: new Date("2024-03-11"), plannedEnd: new Date("2024-05-01"), actualStart: new Date("2024-03-16") },
        { name: "Slab / Roof", order: 4, floor: "Ground", status: "NOT_STARTED", progress: 0, plannedCost: 2800000 },
        { name: "Brick Work", order: 5, floor: "Ground", status: "NOT_STARTED", progress: 0, plannedCost: 1800000 },
        { name: "Plaster", order: 6, floor: "Ground", status: "NOT_STARTED", progress: 0, plannedCost: 900000 },
        { name: "Electrical & Plumbing", order: 7, floor: "Ground", status: "NOT_STARTED", progress: 0, plannedCost: 1500000 },
        { name: "Tiles", order: 8, floor: "Ground", status: "NOT_STARTED", progress: 0, plannedCost: 1200000 },
        { name: "Paint", order: 9, floor: "Ground", status: "NOT_STARTED", progress: 0, plannedCost: 600000 },
        { name: "Finishing & Handover", order: 10, floor: "Ground", status: "NOT_STARTED", progress: 0, plannedCost: 800000 },
      ] },
      payments: { create: [
        { paymentNo: "PAY-001", userId: client.id, amount: 1850000, type: "INSTALLMENT", method: "BANK", status: "PAID", dueDate: new Date("2024-01-10"), paidDate: new Date("2024-01-10"), notes: "Booking advance 10%" },
        { paymentNo: "PAY-002", userId: client.id, amount: 3700000, type: "INSTALLMENT", method: "BANK", status: "PAID", dueDate: new Date("2024-02-28"), paidDate: new Date("2024-02-25"), notes: "Foundation complete 20%" },
        { paymentNo: "PAY-003", userId: client.id, amount: 3700000, type: "INSTALLMENT", method: "bKash", status: "PAID", dueDate: new Date("2024-04-30"), paidDate: new Date("2024-04-28"), notes: "Column stage 20%" },
        { paymentNo: "PAY-004", userId: client.id, amount: 2775000, type: "INSTALLMENT", method: "BANK", status: "UNPAID", dueDate: new Date("2025-01-15"), notes: "Slab complete 15% - DUE" },
        { paymentNo: "PAY-005", userId: client.id, amount: 2775000, type: "INSTALLMENT", method: "BANK", status: "UNPAID", dueDate: new Date("2025-03-15"), notes: "Brick work 15% - DUE" },
      ] },
    },
  })

  const cement = await db.product.findUnique({ where: { slug: "holcim-cement-50kg" } })
  const rod = await db.product.findUnique({ where: { slug: "bsrm-60-grade-12mm" } })
  const brick = await db.product.findUnique({ where: { slug: "first-class-red-brick" } })
  if (cement && rod && brick) {
    await db.order.create({ data: { orderNumber: "ORD-2024-0001", userId: customer.id, subtotal: 100400, deliveryCharge: 1200, total: 101600, status: "DELIVERED", deliveryAddress: "House 12, Road 5, Banani, Dhaka", vehicleType: "Pickup", paymentMethod: "bKash", paymentStatus: "PAID", items: { create: [{ productId: cement.id, quantity: 100, unitPrice: 480, total: 48000 }, { productId: brick.id, quantity: 3000, unitPrice: 14, total: 42000 }, { productId: rod.id, quantity: 0.1, unitPrice: 82000, total: 8200 }] } } })
    await db.order.create({ data: { orderNumber: "ORD-2024-0002", userId: customer.id, projectId: project.id, subtotal: 240000, deliveryCharge: 2500, total: 242500, status: "DISPATCHED", deliveryAddress: "Gulshan 2 Project Site, Dhaka", vehicleType: "Truck", paymentMethod: "Bank", paymentStatus: "PAID", items: { create: [{ productId: cement.id, quantity: 500, unitPrice: 480, total: 240000 }] } } })
  }

  await db.quoteRequest.create({ data: { requestNumber: "Q-2024-0001", userId: client.id, location: "Bashundhara R/A, Block I", plotSize: "5 Katha", buildingType: "duplex", floors: 4, budget: "2.5 Crore", qualityGrade: "PREMIUM", notes: "Looking for modern design with rooftop garden", status: "VISIT_SCHEDULED", quotedAmount: 24000000 } })

  console.log("Seed complete!")
  console.log("Login accounts (password: 123456):")
  console.log("  admin@buildhome.com (Super Admin - all access)")
  console.log("  manager@buildhome.com (Sales Manager - limited access)")
  console.log("  customer@buildhome.com (Customer)")
  console.log("  client@buildhome.com (Project Client)")
  console.log("  engineer@buildhome.com (Site Engineer)")

  const dealer = await db.user.upsert({
    where: { email: "dealer@buildhome.com" }, update: {},
    create: { email: "dealer@buildhome.com", name: "City Materials Dealer", password: pwd, role: "DEALER", phone: "+8801766666666", address: "Mirpur 10, Dhaka" },
  })
  const dealerProducts = ["holcim-cement-50kg", "first-class-red-brick", "river-sand-sylhet"]
  for (const slug of dealerProducts) {
    const p = await db.product.findUnique({ where: { slug } })
    if (p) {
      await db.dealerAssignment.upsert({
        where: { dealerId_productId: { dealerId: dealer.id, productId: p.id } }, update: {},
        create: { dealerId: dealer.id, productId: p.id, dealerPrice: p.unitPrice, commissionPct: slug === "first-class-red-brick" ? 10 : 8 },
      })
    }
  }
  console.log("  dealer@buildhome.com (Dealer/Reseller)")
}

main()
  .catch((e) => { console.error(e); process.exit(1) })
  .finally(async () => { await db.$disconnect() })
