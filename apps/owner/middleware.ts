import { NextResponse, type NextRequest } from 'next/server';
import { createServerClient } from '@supabase/ssr';
import { safeRedirectPath } from './auth-redirect';

function redirectWithCookies(destination: URL, response: NextResponse) {
  const redirectResponse = NextResponse.redirect(destination);
  response.cookies.getAll().forEach((cookie) => redirectResponse.cookies.set(cookie));
  return redirectResponse;
}

export async function middleware(request: NextRequest) {
  let response = NextResponse.next({ request });
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  if (!url || !key) return response;

  const supabase = createServerClient(url, key, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll: (updates) => {
        updates.forEach(({ name, value }) => request.cookies.set(name, value));
        response = NextResponse.next({ request });
        updates.forEach(({ name, value, options }) => response.cookies.set(name, value, options));
      },
    },
  });

  const {
    data: { user },
  } = await supabase.auth.getUser();
  const path = request.nextUrl.pathname;
  const protectedPath = path !== '/' && path !== '/login' && path !== '/register';

  if (protectedPath && !user) {
    const loginUrl = new URL('/login', request.url);
    loginUrl.searchParams.set('next', `${request.nextUrl.pathname}${request.nextUrl.search}`);
    return redirectWithCookies(loginUrl, response);
  }
  if (user && (path === '/' || path === '/login' || path === '/register')) {
    const destination = safeRedirectPath(request.nextUrl.searchParams.get('next')) ?? '/dashboard';
    return redirectWithCookies(new URL(destination, request.url), response);
  }
  return response;
}

export const config = {
  matcher: [
    '/',
    '/login',
    '/register',
    '/dashboard/:path*',
    '/provider-studio/:path*',
    '/provider-onboarding/:path*',
    '/onboarding/:path*',
    '/pets/:path*',
    '/profile/:path*',
    '/settings/:path*',
    '/healthcare/:path*',
    '/bookings/:path*',
    '/marketplace/:path*',
    '/community/:path*',
    '/notifications/:path*',
    '/petista-ai/:path*',
  ],
};
