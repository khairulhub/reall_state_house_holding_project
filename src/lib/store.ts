import { create } from "zustand"

export type ViewKey =
  | "home" | "shop" | "product" | "projects" | "project-detail"
  | "services" | "quote" | "estimator" | "contact" | "login" | "register"
  | "dashboard" | "cart" | "admin-login" | "staff-login"

export interface CartItem {
  productId: string
  slug: string
  name: string
  unit: string
  unitPrice: number
  quantity: number
  image?: string
}

interface User {
  id: string
  email: string
  name: string
  role: "VISITOR" | "CUSTOMER" | "CLIENT" | "ENGINEER" | "ADMIN" | "DEALER"
  permissions: string[]
  phone?: string | null
  avatar?: string | null
}

interface AppState {
  user: User | null
  loading: boolean
  setUser: (u: User | null) => void
  setLoading: (b: boolean) => void
  logout: () => void
  view: ViewKey
  setView: (v: ViewKey) => void
  activeSlug: string
  openProduct: (slug: string) => void
  activeProjectId: string
  openProject: (id: string) => void
  cart: CartItem[]
  addToCart: (item: CartItem) => void
  updateQty: (productId: string, qty: number) => void
  removeFromCart: (productId: string) => void
  clearCart: () => void
}

export const useApp = create<AppState>((set, get) => ({
  user: null,
  loading: true,
  setUser: (u) => set({ user: u }),
  setLoading: (b) => set({ loading: b }),
  logout: async () => {
    await fetch("/api/auth/logout", { method: "POST" })
    set({ user: null, view: "home" })
  },
  view: "home",
  setView: (v) => set({ view: v }),
  activeSlug: "",
  openProduct: (slug) => set({ activeSlug: slug, view: "product" }),
  activeProjectId: "",
  openProject: (id) => set({ activeProjectId: id, view: "project-detail" }),
  cart: [],
  addToCart: (item) => {
    const existing = get().cart.find((c) => c.productId === item.productId)
    if (existing) {
      set({ cart: get().cart.map((c) => c.productId === item.productId ? { ...c, quantity: c.quantity + item.quantity } : c) })
    } else {
      set({ cart: [...get().cart, item] })
    }
  },
  updateQty: (productId, qty) => {
    if (qty <= 0) { get().removeFromCart(productId); return }
    set({ cart: get().cart.map((c) => c.productId === productId ? { ...c, quantity: qty } : c) })
  },
  removeFromCart: (productId) => set({ cart: get().cart.filter((c) => c.productId !== productId) }),
  clearCart: () => set({ cart: [] }),
}))
