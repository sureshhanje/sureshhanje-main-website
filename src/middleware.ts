import createMiddleware from 'next-intl/middleware';
import { NextRequest, NextResponse } from 'next/server';
import { routing } from './i18n/routing';

const intlMiddleware = createMiddleware(routing);

export default function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Intercept any legacy or cached Kannada route and redirect to English
  if (pathname === '/kn' || pathname.startsWith('/kn/')) {
    const cleanPath = pathname.replace(/^\/kn/, '') || '/';
    return NextResponse.redirect(new URL(cleanPath, request.url));
  }

  return intlMiddleware(request);
}

export const config = {
  matcher: ['/((?!api|_next|_vercel|.*\\..*).*)'],
};
