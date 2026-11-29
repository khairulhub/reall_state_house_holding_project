"use client"

import { useEffect } from "react"
import { useApp } from "@/lib/store"
import { apiGet } from "@/lib/api"
import { Navbar } from "@/components/public/navbar"
import { Footer } from "@/components/public/footer"
import { LoginPage } from "@/components/public/login-page"
import { RegisterPage } from "@/components/public/register-page"
import { AdminLoginPage } from "@/components/public/admin-login-page"
import { StaffLoginPage } from "@/components/public/staff-login-page"
import { HomePage } from "@/components/public/home-page"
import { ShopPage } from "@/components/public/shop-page"
import { ProductDetailPage } from "@/components/public/product-detail-page"
import { ProjectsPage } from "@/components/public/projects-page"
import { ProjectDetailPage } from "@/components/public/project-detail-page"
import { ServicesPage } from "@/components/public/services-page"
import { QuotePage } from "@/components/public/quote-page"
import { EstimatorPage } from "@/components/public/estimator-page"
import { ContactPage } from "@/components/public/contact-page"
import { CartPage } from "@/components/public/cart-page"
import { DashboardRouter } from "@/components/dashboard/router"

export default function Home() {
  const { user, loading, view, setUser, setLoading } = useApp()

  useEffect(() => {
    apiGet("/api/auth/me")
      .then((res) => setUser(res.user))
      .catch(() => setUser(null))
      .finally(() => setLoading(false))
  }, [setUser, setLoading])

  if (loading) {
    return (<div className="min-h-screen flex items-center justify-center"><div className="animate-pulse text-muted-foreground">Loading...</div></div>)
  }

  if (view === "dashboard" && user) { return <DashboardRouter /> }
  if (view === "admin-login") { return <AdminLoginPage /> }
  if (view === "staff-login") { return <StaffLoginPage /> }

  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-1">
        {view === "home" && <HomePage />}
        {view === "shop" && <ShopPage />}
        {view === "product" && <ProductDetailPage />}
        {view === "projects" && <ProjectsPage />}
        {view === "project-detail" && <ProjectDetailPage />}
        {view === "services" && <ServicesPage />}
        {view === "quote" && <QuotePage />}
        {view === "estimator" && <EstimatorPage />}
        {view === "contact" && <ContactPage />}
        {view === "cart" && <CartPage />}
        {view === "login" && <LoginPage />}
        {view === "register" && <RegisterPage />}
      </main>
      <Footer />
    </div>
  )
}
