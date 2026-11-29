"use client"

import { DashboardShell } from "@/components/dashboard/shell"
import { DashboardSection } from "./dashboard-section"
import { ProductsSection } from "./products-section"
import { OrdersSection } from "./orders-section"
import { ProjectsSection } from "./projects-section"
import { QuotesSection } from "./quotes-section"
import { UsersSection } from "./users-section"
import { RolesSection } from "./roles-section"
import { FinanceSection } from "./finance-section"
import { ReportsSection } from "./reports-section"
import { UploadsSection } from "./uploads-section"
import { SettingsSection } from "./settings-section"
import { SiteSettingsSection } from "./site-settings-section"
import { CategoriesSection } from "./categories-section"
import { SiteVisitsSection } from "./site-visits-section"
import { DealersSection } from "./dealers-section"
import { Card, CardContent } from "@/components/ui/card"
import { Lock } from "lucide-react"
import type { SessionUser } from "@/lib/auth"

interface AdminPanelProps {
  user: SessionUser
  active: string
  setActive: (key: string) => void
}

const SECTION_META: Record<string, { title: string; subtitle: string; perm: string }> = {
  dashboard: { title: "Dashboard", subtitle: "Overview of your construction business", perm: "dashboard" },
  products: { title: "Products", subtitle: "Manage your product catalog", perm: "products" },
  categories: { title: "Categories", subtitle: "Manage material categories", perm: "categories" },
  orders: { title: "Orders", subtitle: "Process and track customer orders", perm: "orders" },
  projects: { title: "Projects", subtitle: "Construction project management", perm: "projects" },
  sitevisits: { title: "Site Visits", subtitle: "Schedule and manage site visits", perm: "sitevisits" },
  quotes: { title: "Quote Requests", subtitle: "Review and respond to client quote requests", perm: "quotes" },
  dealers: { title: "Dealers", subtitle: "Manage dealers and reseller assignments", perm: "dealers" },
  users: { title: "Users", subtitle: "Manage all platform users", perm: "users" },
  roles: { title: "Roles & Permissions", subtitle: "Configure admin access levels", perm: "roles" },
  finance: { title: "Accounts & Finance", subtitle: "Track earnings, expenses and dues", perm: "finance" },
  reports: { title: "Reports", subtitle: "Generate business reports", perm: "reports" },
  uploads: { title: "File Uploads", subtitle: "Upload and manage documents and media", perm: "uploads" },
  settings: { title: "Site Settings", subtitle: "Manage logo, text, contact info, and branding", perm: "settings" },
}

export function AdminPanel({ user, active, setActive }: AdminPanelProps) {
  const meta = SECTION_META[active] || SECTION_META.dashboard
  const hasPerm = user.permissions.includes(meta.perm)
  return (
    <DashboardShell user={user} active={active} onNavigate={setActive} title={meta.title} subtitle={meta.subtitle}>
      {!hasPerm ? <AccessDenied /> : (
        <>
          {active === "dashboard" && <DashboardSection onNavigate={setActive} />}
          {active === "products" && <ProductsSection />}
          {active === "categories" && <CategoriesSection />}
          {active === "orders" && <OrdersSection />}
          {active === "projects" && <ProjectsSection />}
          {active === "sitevisits" && <SiteVisitsSection />}
          {active === "quotes" && <QuotesSection />}
          {active === "dealers" && <DealersSection />}
          {active === "users" && <UsersSection user={user} onNavigate={setActive} />}
          {active === "roles" && <RolesSection user={user} />}
          {active === "finance" && <FinanceSection user={user} />}
          {active === "reports" && <ReportsSection />}
          {active === "uploads" && <UploadsSection />}
          {active === "settings" && <SiteSettingsSection />}
        </>
      )}
    </DashboardShell>
  )
}

function AccessDenied() {
  return (
    <Card>
      <CardContent className="p-10 flex flex-col items-center justify-center text-center">
        <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-100 text-red-700 mb-3">
          <Lock className="h-7 w-7" />
        </div>
        <h2 className="text-lg font-semibold">Access Denied</h2>
        <p className="text-sm text-muted-foreground mt-1 max-w-sm">
          You do not have permission to view this section. Please contact a senior administrator if you believe this is an error.
        </p>
      </CardContent>
    </Card>
  )
}
