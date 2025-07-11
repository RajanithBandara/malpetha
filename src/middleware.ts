import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
    const isLoggedIn = request.cookies.get('token')?.value

    const protectedPaths = ['/admin','/admin/dashboard','/admin/dashboard/team', '/admin/dashboard/settings']

    const path = request.nextUrl.pathname

    if (protectedPaths.includes(path) && !isLoggedIn) {
        return NextResponse.redirect(new URL('/login', request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/admin','/admin/dashboard','/admin/dashboard/team', '/admin/dashboard/settings'], // paths to protect
}
