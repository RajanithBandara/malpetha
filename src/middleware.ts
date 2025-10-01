import { NextRequest, NextResponse } from 'next/server';

export function middleware(request: NextRequest) {
    const adminToken = request.cookies.get('token')?.value;
    const volunteerToken = request.cookies.get('volunteerToken')?.value;

    const protectedPaths = [
        '/admin',
        '/admin/dashboard',
        '/admin/dashboard/team',
        '/admin/dashboard/settings',
    ];

    const volunteerPaths = [
        '/vlog/attendence',
    ];

    const path = request.nextUrl.pathname;

    // Protect admin routes
    if (protectedPaths.some(route => path.startsWith(route))) {
        if (!adminToken) {
            return NextResponse.redirect(new URL('/login', request.url));
        }
    }

    // Protect volunteer routes
    if (volunteerPaths.some(route => path.startsWith(route))) {
        if (!volunteerToken) {
            return NextResponse.redirect(new URL('/vlog', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        '/admin/:path*',
        '/vlog/:path*',
        '/volunteer/:path*'
    ]
};
