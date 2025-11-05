import { type NextRequest, NextResponse } from "next/server";
import { auth } from "@/lib/auth";

/**
 * Protected routes configuration
 */
const protectedRoutes = [
  "/dashboard",
  "/clients",
  "/projects",
  "/tickets",
  "/settings",
  "/invitations",
];

const authRoutes = [
  "/auth/login",
  "/auth/signup",
  "/auth/verify-email",
  "/auth/reset-password",
  "/auth/accept-invitation",
];

/**
 * Next.js Proxy for route protection (Next.js 16+)
 *
 * - Redirects unauthenticated users from protected routes to /auth/login
 * - Redirects authenticated users from auth routes to /dashboard
 * - Allows public routes to be accessed by anyone
 */
export default async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // Check if the route is protected
  const isProtectedRoute = protectedRoutes.some((route) =>
    pathname.startsWith(route),
  );
  const isAuthRoute = authRoutes.some((route) => pathname.startsWith(route));

  try {
    // Get session from Better Auth
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    // Redirect authenticated users away from auth pages
    if (isAuthRoute && session) {
      return NextResponse.redirect(new URL("/dashboard", request.url));
    }

    // Redirect unauthenticated users from protected pages
    if (isProtectedRoute && !session) {
      const loginUrl = new URL("/auth/login", request.url);
      loginUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(loginUrl);
    }

    // Check email verification for protected routes
    if (isProtectedRoute && session && !session.user.emailVerified) {
      // Allow access to verify-email page
      if (pathname === "/auth/verify-email") {
        return NextResponse.next();
      }

      const verifyUrl = new URL("/auth/verify-email", request.url);
      verifyUrl.searchParams.set("redirect", pathname);
      return NextResponse.redirect(verifyUrl);
    }

    return NextResponse.next();
  } catch (error) {
    console.error("Proxy error:", error);

    // On error, redirect to log in for protected routes
    if (isProtectedRoute) {
      return NextResponse.redirect(new URL("/auth/login", request.url));
    }

    return NextResponse.next();
  }
}

/**
 * Proxy matcher configuration
 * Only run proxy on specific paths
 */
export const config = {
  matcher: [
    /*
     * Match all request paths except:
     * - _next/static (static files)
     * - _next/image (image optimization files)
     * - favicon.ico (favicon file)
     * - public folder
     * - api routes (handled separately in route handlers)
     */
    "/((?!_next/static|_next/image|favicon.ico|public/).*)",
  ],
};
