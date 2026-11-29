// Client-side fetch helpers with session header forwarding
export async function apiGet<T = any>(url: string): Promise<T> {
  const res = await fetch(url, { headers: { "x-bh-session": getCookie("bh_session") || "" } })
  if (!res.ok) throw new Error((await res.json().catch(() => ({})).error) || "Request failed")
  return res.json()
}

export async function apiPost<T = any>(url: string, body?: any): Promise<T> {
  const res = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-bh-session": getCookie("bh_session") || "" },
    body: body ? JSON.stringify(body) : undefined,
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || "Request failed")
  return data
}

export async function apiPut<T = any>(url: string, body: any): Promise<T> {
  const res = await fetch(url, {
    method: "PUT",
    headers: { "Content-Type": "application/json", "x-bh-session": getCookie("bh_session") || "" },
    body: JSON.stringify(body),
  })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || "Request failed")
  return data
}

export async function apiDelete<T = any>(url: string): Promise<T> {
  const res = await fetch(url, { method: "DELETE", headers: { "x-bh-session": getCookie("bh_session") || "" } })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || "Request failed")
  return data
}

export async function apiUpload(url: string, file: File, category = "general") {
  const form = new FormData()
  form.append("file", file)
  form.append("category", category)
  const res = await fetch(url, { method: "POST", headers: { "x-bh-session": getCookie("bh_session") || "" }, body: form })
  const data = await res.json().catch(() => ({}))
  if (!res.ok) throw new Error(data.error || "Upload failed")
  return data
}

function getCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined
  const match = document.cookie.match(new RegExp("(^| )" + name + "=([^;]+)"))
  return match ? match[2] : undefined
}

export function formatBDT(n: number): string {
  return "৳ " + new Intl.NumberFormat("en-IN").format(Math.round(n))
}

export function formatUSD(n: number): string {
  return "$ " + new Intl.NumberFormat("en-US").format(Math.round(n / 110))
}
