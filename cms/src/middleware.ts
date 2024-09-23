"use client"
import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'
import { check_auth } from './services/api/auth'
import { AxiosRequestConfig } from 'axios';
// This function can be marked `async` if using `await` inside
export async function middleware(request: NextRequest) {

    const url = request.nextUrl.clone();
    const pathname = url.pathname;

    // Filter out Next.js internal paths
    if (pathname.startsWith('/_next') || pathname.startsWith('/api')) {
        return NextResponse.next();
    }
    if (pathname.startsWith("/favicon.ico")) {
        return NextResponse.next()
    }
    if (pathname === '/signin') {
        return NextResponse.next();
    }
    if (pathname.startsWith('/forget-password')) {
        return NextResponse.next();
    }
    let cookie = request.cookies.get("token")
    // const request_url = request.nextUrl.pathname;
    // console.log("tokens : ", cookie)
    try {
        const cookie_config: AxiosRequestConfig = {
            headers: {
                Cookie: `token=${cookie?.value}`
            }
        }
        await check_auth(cookie_config);
        if (pathname === "/") {
            return NextResponse.redirect(new URL("/dashboard", request.url))
        }
        if (pathname === "/signin") {
            return NextResponse.redirect(new URL("/dashboard", request.url));
        }
    } catch (e) {
        console.error("middleware error : ", e)
        if (pathname !== "/signin") {
            return NextResponse.redirect(new URL("/signin", request.url));
        }
    }
    return NextResponse.next();
}