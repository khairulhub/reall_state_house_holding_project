import { clearSession, jsonRes } from "@/lib/auth"

export async function POST() {
  await clearSession()
  return jsonRes({ ok: true })
}
