import { auth } from "@/shared/lib/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
  const isLoggedIn = !!req.auth
  if (!isLoggedIn) {
    return NextResponse.redirect(new URL("/", req.url))
  }
  if (req.nextUrl.pathname === "/") {
    return NextResponse.redirect(new URL("/today", req.url))
  }
  return NextResponse.next()
})

export const config = {
  matcher: ["/today/:path*", "/projects/:path*", "/dashboard/:path*"],
}
