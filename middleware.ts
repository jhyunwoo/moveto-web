import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const requestHeaders = new Headers(request.headers)

  // NextRequest.ip was removed in Next.js 15; read the client IP from the proxy headers instead.
  const ip =
    request.headers.get("x-real-ip") ??
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ??
    ""

  requestHeaders.set("x-forwarded-for", ip)

  return NextResponse.next({
    request: {
      headers: requestHeaders,
    },
  })
}
