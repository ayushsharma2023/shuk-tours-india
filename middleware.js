import { NextResponse } from 'next/server';
import { createMiddlewareClient } from '@supabase/auth-helpers-nextjs';

export async function middleware(req) {
  const res = NextResponse.next();
  const supabase = createMiddlewareClient({ req, res });

  const {
    data: { session },
  } = await supabase.auth.getSession();

  const isPublicRoute = req.nextUrl.pathname.startsWith('/admin/login');

  if (!session && !isPublicRoute) {
    // If the user is not logged in and is trying to access a protected page,
    // redirect them to the login page.
    const redirectUrl = new URL('/admin/login', req.nextUrl.origin);
    return NextResponse.redirect(redirectUrl);
  }

  if (session && isPublicRoute) {
    // If the user is logged in and is trying to access the login page,
    // redirect them to the dashboard.
    const redirectUrl = new URL('/admin/dashboard', req.nextUrl.origin);
    return NextResponse.redirect(redirectUrl);
  }

  if (session && !req.nextUrl.pathname.startsWith('/admin')) {
    // If the user is logged in and trying to access non-admin pages,
    // redirect them to the dashboard.
    const redirectUrl = new URL('/admin/dashboard', req.nextUrl.origin);
    return NextResponse.redirect(redirectUrl);
  }

  // Prevent caching of admin pages to avoid showing dashboard after logout on back navigation
  if (req.nextUrl.pathname.startsWith('/admin')) {
    res.headers.set(
      'Cache-Control',
      'no-store, no-cache, must-revalidate, proxy-revalidate, max-age=0, s-maxage=0, private'
    );
    res.headers.set('Pragma', 'no-cache');
    res.headers.set('Expires', '0');
  }

  return res;
}

export const config = {
  matcher: '/admin/:path*',
};
