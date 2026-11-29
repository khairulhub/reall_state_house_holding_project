import { jsonRes, ALL_PERMISSIONS } from "@/lib/auth"

export async function GET() {
  return jsonRes({ permissions: ALL_PERMISSIONS })
}
