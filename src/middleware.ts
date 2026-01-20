
import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { verifyToken, signAccessToken } from '@/lib/auth';

export async function middleware(request: NextRequest) {
    const path = request.nextUrl.pathname;

    // Define protected and public routes
    const isProtectedRoute = path.startsWith('/admin') && !path.startsWith('/admin/login') && !path.startsWith('/admin/signup');
    const isAuthRoute = path.startsWith('/admin/login') || path.startsWith('/admin/signup');

    const accessToken = request.cookies.get('accessToken')?.value;
    const refreshToken = request.cookies.get('refreshToken')?.value;

    // 1. Check if user has a valid access token
    let user = null;
    if (accessToken) {
        user = await verifyToken(accessToken);
    }

    // 2. If no valid access token but has refresh token, try to refresh
    if (!user && refreshToken) {
        const refreshPayload = await verifyToken(refreshToken);
        if (refreshPayload) {
            // Valid refresh token -> Generate new access token
            const newAccessToken = await signAccessToken({
                sub: refreshPayload.sub,
                username: refreshPayload.username
            });

            // Create response with new cookie
            const response = NextResponse.next();
            response.cookies.set('accessToken', newAccessToken, {
                httpOnly: true,
                secure: process.env.NODE_ENV === 'production',
                maxAge: 60 * 15, // 15 mins
                path: '/',
            });

            // If we are on an auth route (login/signup) and we just refreshed, we should redirect to dashboard
            if (isAuthRoute) {
                return NextResponse.redirect(new URL('/admin/dashboard', request.url));
            }

            return response;
        }
    }

    // 3. Auth Route Logic (Login/Signup)
    if (isAuthRoute && (user || refreshToken)) {
        if (user) {
            return NextResponse.redirect(new URL('/admin/dashboard', request.url));
        }
    }

    // 4. Protected Route Logic
    if (isProtectedRoute) {
        if (!user) {
            return NextResponse.redirect(new URL('/admin/login', request.url));
        }
    }

    return NextResponse.next();
}

export const config = {
    matcher: ['/admin/:path*'],
};
