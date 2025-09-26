import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import jwt from 'jsonwebtoken'

export function middleware(request: NextRequest) {
  const path = request.nextUrl.pathname
  const isPublicPath = path === '/login' || path === '/signup' || path === '/verifyemail'
  const token = request.cookies.get('token')?.value

  if (isPublicPath && token) {
    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET as string) as { id: string }
      return NextResponse.redirect(new URL(`/profile/${decoded.id}`, request.url))
    } catch (err) {
      // ❌ Token invalid → delete cookie + let user access login/signup
      const res = NextResponse.next()
      res.cookies.delete('token')
      return res
    }
  }

  if (!isPublicPath && !token) {
    return NextResponse.redirect(new URL('/login', request.url))
  }

  return NextResponse.next()
}

export const config = {
  matcher: ['/', '/profile/:path*', '/login', '/signup', '/verifyemail'],
}
