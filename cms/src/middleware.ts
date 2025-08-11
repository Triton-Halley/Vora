"use client"
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { check_auth } from './services/api/auth'
import { AxiosRequestConfig } from 'axios';

export async function middleware(request: NextRequest) {
    const url = request.nextUrl.clone();
    const pathname = url.pathname;

    // Public paths that don't need auth check
    const publicPaths = ['/_next', '/api', '/favicon.ico', '/signin', '/forget-password'];
    if (publicPaths.some(path => pathname.startsWith(path))) {
        return NextResponse.next();
    }

    const token = request.cookies.get("token");

    // If no token, redirect to signin
    if (!token) {
        return NextResponse.redirect(new URL("/signin", request.url));
    }

    try {
        // Only check auth if we're not already authenticated
        const lastAuthCheck = request.cookies.get("last_auth_check");
        const currentTime = Date.now();
        
        // Only check auth every 5 minutes
        if (!lastAuthCheck || (currentTime - parseInt(lastAuthCheck.value)) > 300000) {
            console.log("checking auth");
            const cookie_config: AxiosRequestConfig = {
                headers: {
                    Cookie: `token=${token.value}`
                }
            }
            await check_auth(cookie_config);
            
            // Set last auth check time
            const response = NextResponse.next();
            response.cookies.set("last_auth_check", currentTime.toString());
            return response;
        }

        // Handle root and signin redirects
        if (pathname === "/" || pathname === "/signin") {
            return NextResponse.redirect(new URL("/dashboard", request.url));
        }

        return NextResponse.next();
    } catch (e) {
        console.error("middleware error : ", e);
        // Clear the auth check cookie on error
        const response = NextResponse.redirect(new URL("/signin", request.url));
        response.cookies.delete("last_auth_check");
        return response;
    }
}