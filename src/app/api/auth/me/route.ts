import { getApiSession, jsonRes } from "@/lib/auth"

export async function GET() {
  const user = await getApiSession()
  if (!user) return jsonRes({ user: null })
  return jsonRes({ user })
}
