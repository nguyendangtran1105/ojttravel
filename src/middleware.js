import { NextResponse } from 'next/server';

// Public routes/files that do not require auth
const PUBLIC = ['/login', '/favicon.ico', '/_next', '/api'];

export function middleware(request) {
  const { pathname } = request.nextUrl;

  // Allow public paths
  if (PUBLIC.some((p) => pathname === p || pathname.startsWith(`${p}/`))) {
    return NextResponse.next();
  }

  // Require cookie for everything else
  const hasToken = request.cookies.get('auth_token');
  if (!hasToken) {
    const url = new URL('/login', request.url);
    url.searchParams.set('redirect', pathname);
    return NextResponse.redirect(url);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/((?!_next/static|_next/image|favicon.ico).*)'],
};

