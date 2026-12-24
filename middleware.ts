import { NextResponse } from "next/server"
import type { NextRequest } from "next/server"

export function middleware(request: NextRequest) {
  const token = request.cookies.get("token")?.value || request.headers.get("Authorization")?.split(" ")[1]
  
  const authPaths = ["/signin", "/signup", "/reset-password"]
  const isAuthPage = authPaths.some(path => request.nextUrl.pathname.startsWith(path))

  // Si tentative d'accès à une page protégée sans token
  if (!token && request.nextUrl.pathname.startsWith("/dashboard")) {
    const url = request.nextUrl.clone()
    url.pathname = "/signin"
    return NextResponse.redirect(url)
  }

  // Si tentative d'accès aux pages d'authentification avec token
  if (token && isAuthPage) {
    const url = request.nextUrl.clone()
    url.pathname = "/dashboard"
    return NextResponse.redirect(url)
  }

  return NextResponse.next()
}


export const config = {
  // "/search/:path*",
  matcher: ["/dashboard/:path*", "/signin", "/signup", "/reset-password/:path*", ],
}
