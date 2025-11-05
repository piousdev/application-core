/**
 * Role-Based Access Control (RBAC) for Skyll Platform
 *
 * Roles:
 * - admin: Full system access, can manage all resources
 * - editor: Can manage clients, projects, tickets, and create invitations
 * - client: Can view and interact with their assigned projects and tickets
 */

export type UserRole = "admin" | "editor" | "client";

/**
 * Permissions grouped by resource type
 */
export const PERMISSIONS = {
  // User management
  users: {
    create: ["admin"],
    read: ["admin", "editor"],
    update: ["admin"],
    delete: ["admin"],
    list: ["admin", "editor"],
  },

  // Invitation management
  invitations: {
    create: ["admin", "editor"],
    read: ["admin", "editor"],
    update: ["admin", "editor"],
    delete: ["admin", "editor"],
    list: ["admin", "editor"],
  },

  // Client management
  clients: {
    create: ["admin", "editor"],
    read: ["admin", "editor", "client"],
    update: ["admin", "editor"],
    delete: ["admin"],
    list: ["admin", "editor"],
  },

  // Project management
  projects: {
    create: ["admin", "editor"],
    read: ["admin", "editor", "client"],
    update: ["admin", "editor"],
    delete: ["admin"],
    list: ["admin", "editor", "client"],
  },

  // Ticket management
  tickets: {
    create: ["admin", "editor", "client"],
    read: ["admin", "editor", "client"],
    update: ["admin", "editor"],
    delete: ["admin"],
    list: ["admin", "editor", "client"],
    assign: ["admin", "editor"],
  },

  // Comment management
  comments: {
    create: ["admin", "editor", "client"],
    read: ["admin", "editor", "client"],
    update: ["admin", "editor"],
    delete: ["admin", "editor"],
    list: ["admin", "editor", "client"],
    markInternal: ["admin", "editor"],
  },

  // File management
  files: {
    upload: ["admin", "editor", "client"],
    read: ["admin", "editor", "client"],
    delete: ["admin", "editor"],
    list: ["admin", "editor", "client"],
  },

  // System settings
  settings: {
    read: ["admin"],
    update: ["admin"],
  },
} as const;

/**
 * Check if a role has a specific permission
 */
export function hasPermission(
  userRole: UserRole,
  resource: keyof typeof PERMISSIONS,
  action: string,
): boolean {
  const resourcePermissions = PERMISSIONS[resource];
  if (!resourcePermissions) {
    return false;
  }

  const allowedRoles =
    resourcePermissions[action as keyof typeof resourcePermissions];
  if (!allowedRoles) {
    return false;
  }

  return (allowedRoles as readonly string[]).includes(userRole);
}

/**
 * Check if a role is at least as privileged as a target role
 * Hierarchy: admin > editor > client
 */
export function hasRoleLevel(
  userRole: UserRole,
  targetRole: UserRole,
): boolean {
  const roleHierarchy: Record<UserRole, number> = {
    admin: 3,
    editor: 2,
    client: 1,
  };

  return roleHierarchy[userRole] >= roleHierarchy[targetRole];
}

/**
 * Check if a role can manage another role
 * - admin can manage all roles
 * - editor can manage client role only
 * - client cannot manage any roles
 */
export function canManageRole(
  managerRole: UserRole,
  targetRole: UserRole,
): boolean {
  if (managerRole === "admin") {
    return true;
  }

  if (managerRole === "editor" && targetRole === "client") {
    return true;
  }

  return false;
}

/**
 * Get all permissions for a role
 */
export function getRolePermissions(userRole: UserRole): string[] {
  const permissions: string[] = [];

  for (const [resource, actions] of Object.entries(PERMISSIONS)) {
    for (const [action, roles] of Object.entries(actions)) {
      if ((roles as readonly string[]).includes(userRole)) {
        permissions.push(`${resource}:${action}`);
      }
    }
  }

  return permissions;
}

/**
 * Permission check error
 */
export class PermissionError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "PermissionError";
  }
}

/**
 * Assert that a user has a specific permission
 * Throws PermissionError if not authorized
 */
export function assertPermission(
  userRole: UserRole,
  resource: keyof typeof PERMISSIONS,
  action: string,
): void {
  if (!hasPermission(userRole, resource, action)) {
    throw new PermissionError(
      `Role '${userRole}' does not have permission to '${action}' on '${resource}'`,
    );
  }
}

/**
 * Resource ownership check helpers
 * These help implement resource-level access control beyond role-based
 */
export const ownership = {
  /**
   * Check if a user owns or can access a resource
   * For clients: can only access resources assigned to them
   * For editors: can access all client resources
   * For admins: can access everything
   */
  canAccess(
    userRole: UserRole,
    userId: string,
    resourceOwnerId?: string,
  ): boolean {
    // Admin can access everything
    if (userRole === "admin") {
      return true;
    }

    // Editor can access all resources
    if (userRole === "editor") {
      return true;
    }

    // Client can only access their own resources
    if (userRole === "client" && resourceOwnerId) {
      return userId === resourceOwnerId;
    }

    return false;
  },

  /**
   * Check if a user can modify a resource
   * Clients generally cannot modify resources created by others
   */
  canModify(
    userRole: UserRole,
    userId: string,
    resourceOwnerId?: string,
  ): boolean {
    // Admin can modify everything
    if (userRole === "admin") {
      return true;
    }

    // Editor can modify everything except admin-owned resources
    if (userRole === "editor") {
      return true;
    }

    // Client can only modify their own resources
    if (userRole === "client" && resourceOwnerId) {
      return userId === resourceOwnerId;
    }

    return false;
  },
};

/**
 * Role display names and descriptions
 */
export const ROLE_INFO: Record<
  UserRole,
  { label: string; description: string }
> = {
  admin: {
    label: "Administrator",
    description: "Full system access. Can manage all resources and settings.",
  },
  editor: {
    label: "Editor",
    description:
      "Can manage clients, projects, tickets, and create invitations.",
  },
  client: {
    label: "Client",
    description: "Can view and interact with assigned projects and tickets.",
  },
};
