import { NextResponse, type NextRequest } from 'next/server';

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check auth session cookies (Supabase auth or takumi_session cookie)
  const authCookie =
    request.cookies.get('takumi_session') ||
    request.cookies.get('sb-access-token') ||
    request.cookies.get('supabase-auth-token');

  const isAuthenticated = !!authCookie?.value;
  const userRole = authCookie?.value?.includes('admin') ? 'admin' : 'member';

  let response = NextResponse.next();

  // 1. Logged-in user trying to access auth/landing pages (/login, /register, /) -> redirect to dashboard
  if (isAuthenticated && (pathname === '/login' || pathname === '/register' || pathname === '/')) {
    const targetDashboard = userRole === 'admin' ? '/admin/dashboard' : '/dashboard';
    response = NextResponse.redirect(new URL(targetDashboard, request.url));
  }
  // 2. Unauthenticated user trying to access protected routes -> redirect to /login
  else if (!isAuthenticated && (
    pathname.startsWith('/dashboard') ||
    pathname.startsWith('/modules') ||
    pathname.startsWith('/flashcards') ||
    pathname.startsWith('/cbt') ||
    pathname.startsWith('/admin')
  )) {
    response = NextResponse.redirect(new URL('/login', request.url));
  }

  // Disable BFCache (Back-Forward Cache) for secure auth state check
  response.headers.set('Cache-Control', 'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0');
  response.headers.set('Pragma', 'no-cache');
  response.headers.set('Expires', '0');

  return response;
}

export const config = {
  matcher: [
    '/',
    '/login',
    '/register',
    '/admin/:path*',
    '/dashboard/:path*',
    '/modules/:path*',
    '/flashcards/:path*',
    '/cbt/:path*'
  ]
};
