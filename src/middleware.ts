import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
    const isLoggedIn = request.cookies.get('isLoggedIn')?.value;

    if (request.nextUrl.pathname.startsWith('/home')) {
        if (!isLoggedIn) {
            return NextResponse.redirect(new URL('/auth/not-authorized', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/home/:path*'],
};