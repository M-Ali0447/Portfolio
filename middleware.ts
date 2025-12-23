import { NextRequest, NextResponse } from 'next/server';
import { locales, defaultLocale } from '@/lib/i18n';

export function middleware(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  // Check if pathname already has a locale
  const pathnameHasLocale = locales.some(
    (locale) => pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`
  );

  // If locale is present in URL, ensure it's valid and continue
  if (pathnameHasLocale) {
    // Get the locale from pathname
    const locale = pathname.split('/')[1];

    // Validate locale
    if (locales.includes(locale as any)) {
      // Valid locale - proceed normally
      return NextResponse.next();
    }
  }

  // Redirect to default locale if no locale in pathname
  const locale = defaultLocale;
  request.nextUrl.pathname = `/${locale}${pathname}`;
  return NextResponse.redirect(request.nextUrl);
}

export const config = {
  matcher: ['/((?!api|_next/static|_next/image|images|favicon.ico|projects).*)'],
};
