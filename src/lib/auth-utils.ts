import { headers } from "next/headers";
import { redirect } from "next/navigation";
import type { Session, User } from "./auth";
import { auth } from "./auth";
import type { UserRole } from "./rbac";
import { assertPermission, hasPermission, type PERMISSIONS } from "./rbac";

/**
 * Get the current session in Server Components
 * Returns null if not authenticated
 */
export async function getSession(): Promise<Session | null> {
  try {
    const headersList = await headers();
    const session = await auth.api.getSession({
      headers: headersList,
    });

    return session;
  } catch (error) {
    console.error("Error getting session:", error);
    return null;
  }
}

/**
 * Require authentication in Server Components
 * Redirects to login if not authenticated
 */
export async function requireAuth(): Promise<Session> {
  const session = await getSession();

  if (!session) {
    redirect("/auth/login");
  }

  return session;
}

/**
 * Require specific role in Server Components
 * Redirects to login if not authenticated
 * Throws error if authenticated but wrong role
 */
export async function requireRole(
  role: UserRole | UserRole[],
): Promise<Session> {
  const session = await requireAuth();
  const userRole = session.user.role as UserRole;

  const allowedRoles = Array.isArray(role) ? role : [role];

  if (!allowedRoles.includes(userRole)) {
    throw new Error(
      `Access denied. Required role: ${allowedRoles.join(" or ")}, current role: ${userRole}`,
    );
  }

  return session;
}

/**
 * Require specific permission in Server Components
 */
export async function requirePermission(
  resource: keyof typeof PERMISSIONS,
  action: string,
): Promise<Session> {
  const session = await requireAuth();
  const userRole = session.user.role as UserRole;

  assertPermission(userRole, resource, action);

  return session;
}

/**
 * Check if the current user has a specific permission
 * Returns false if not authenticated
 */
export async function checkPermission(
  resource: keyof typeof PERMISSIONS,
  action: string,
): Promise<boolean> {
  const session = await getSession();

  if (!session) {
    return false;
  }

  const userRole = session.user.role as UserRole;
  return hasPermission(userRole, resource, action);
}

/**
 * Get the current user
 * Returns null if not authenticated
 */
export async function getCurrentUser(): Promise<User | null> {
  const session = await getSession();
  return session?.user || null;
}

/**
 * Require email verification
 * Redirects to verify-email page if not verified
 */
export async function requireEmailVerification(): Promise<Session> {
  const session = await requireAuth();

  if (!session.user.emailVerified) {
    redirect("/auth/verify-email");
  }

  return session;
}

/**
 * API Route protection utilities
 */
export const apiAuth = {
  /**
   * Get session from API route request
   */
  async getSession(request: Request): Promise<Session | null> {
    try {
      const session = await auth.api.getSession({
        headers: request.headers,
      });

      return session;
    } catch (error) {
      console.error("Error getting session in API route:", error);
      return null;
    }
  },

  /**
   * Require authentication in API routes
   * Returns error response if not authenticated
   */
  async requireAuth(
    request: Request,
  ): Promise<
    { session: Session; error: null } | { session: null; error: Response }
  > {
    const session = await this.getSession(request);

    if (!session) {
      return {
        session: null,
        error: Response.json({ error: "Unauthorized" }, { status: 401 }),
      };
    }

    return { session, error: null };
  },

  /**
   * Require specific role in API routes
   */
  async requireRole(
    request: Request,
    role: UserRole | UserRole[],
  ): Promise<
    { session: Session; error: null } | { session: null; error: Response }
  > {
    const { session, error } = await this.requireAuth(request);

    if (error || !session) {
      return {
        session: null,
        error:
          error || Response.json({ error: "Unauthorized" }, { status: 401 }),
      };
    }

    const userRole = session.user.role as UserRole;
    const allowedRoles = Array.isArray(role) ? role : [role];

    if (!allowedRoles.includes(userRole)) {
      return {
        session: null,
        error: Response.json(
          {
            error: `Access denied. Required role: ${allowedRoles.join(" or ")}`,
          },
          { status: 403 },
        ),
      };
    }

    return { session, error: null };
  },

  /**
   * Require specific permission in API routes
   */
  async requirePermission(
    request: Request,
    resource: keyof typeof PERMISSIONS,
    action: string,
  ): Promise<
    { session: Session; error: null } | { session: null; error: Response }
  > {
    const { session, error } = await this.requireAuth(request);

    if (error || !session) {
      return {
        session: null,
        error:
          error || Response.json({ error: "Unauthorized" }, { status: 401 }),
      };
    }

    const userRole = session.user.role as UserRole;

    if (!hasPermission(userRole, resource, action)) {
      return {
        session: null,
        error: Response.json(
          {
            error: `Access denied. You don't have permission to ${action} ${resource}`,
          },
          { status: 403 },
        ),
      };
    }

    return { session, error: null };
  },
};
