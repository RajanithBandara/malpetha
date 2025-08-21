import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
    const isLoggedIn = request.cookies.get('token')?.value;

    // Set the correct registration open date (August 10, 2025)
    const REGISTRATION_OPENS = new Date('2025-08-22T00:00:00');
    const REGISTRATION_CLOSES = new Date('2025-09-05T23:59:59');

    const protectedPaths = [
        '/admin',
        '/admin/dashboard',
        '/admin/dashboard/team',
        '/admin/dashboard/settings',
    ];

    const path = request.nextUrl.pathname;

    // Protect admin routes
    if (protectedPaths.includes(path) && !isLoggedIn) {
        return NextResponse.redirect(new URL('/login', request.url));
    }

    // Restrict access to /register before REGISTRATION_OPENS
    if (path === '/register') {
        const currentDate = new Date();
        if (currentDate < REGISTRATION_OPENS || currentDate > REGISTRATION_CLOSES) {
            return NextResponse.redirect(new URL('/register-opensoon', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/admin',
        '/admin/dashboard',
        '/admin/dashboard/team',
        '/admin/dashboard/settings',
        '/register',
    ],
};
