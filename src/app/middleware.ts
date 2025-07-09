import { NextRequest, NextResponse } from 'next/server'

export function middleware(request: NextRequest) {
    const isLoggedIn = request.cookies.get('token')?.value

    const protectedPaths = ['/admin']

    const path = request.nextUrl.pathname

    if (protectedPaths.includes(path) && !isLoggedIn) {
        return NextResponse.redirect(new URL('/login', request.url))
    }

    return NextResponse.next()
}

export const config = {
    matcher: ['/admin'], // paths to protect
}
