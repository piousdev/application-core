import { randomUUID } from "node:crypto";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { invitation } from "@/db/schema";
import { sendEmail } from "./email";
import { env } from "./env";

/**
 * Invitation token expiry: 7 days
 */
const INVITATION_EXPIRY_DAYS = 7;

/**
 * Create a new invitation
 */
export async function createInvitation({
  email,
  role,
  clientId,
  createdById,
}: {
  email: string;
  role: "admin" | "editor" | "client";
  clientId?: string;
  createdById: string;
}) {
  // Validate that the creator has permission (admin or editor)
  const creator = await db.query.user.findFirst({
    where: (users, { eq }) => eq(users.id, createdById),
  });

  if (!creator) {
    throw new Error("Creator not found");
  }

  if (creator.role !== "admin" && creator.role !== "editor") {
    throw new Error("Only admin and editor roles can create invitations");
  }

  // Check if user already exists
  const existingUser = await db.query.user.findFirst({
    where: (users, { eq }) => eq(users.email, email),
  });

  if (existingUser) {
    throw new Error("User with this email already exists");
  }

  // Check if there's already a valid (unused and not expired) invitation
  const now = new Date();
  const existingInvitation = await db.query.invitation.findFirst({
    where: (invitations, { and, eq, gt }) =>
      and(
        eq(invitations.email, email),
        eq(invitations.used, false),
        gt(invitations.expiresAt, now),
      ),
  });

  if (existingInvitation) {
    throw new Error("A valid invitation for this email already exists");
  }

  // Generate unique token
  const token = randomUUID();

  // Calculate expiry date (7 days from now)
  const expiresAt = new Date();
  expiresAt.setDate(expiresAt.getDate() + INVITATION_EXPIRY_DAYS);

  // Create invitation
  const [newInvitation] = await db
    .insert(invitation)
    .values({
      id: randomUUID(),
      email,
      role,
      token,
      expiresAt,
      clientId: clientId || null,
      createdById,
      used: false,
      usedAt: null,
    })
    .returning();

  // Send invitation email
  const inviteUrl = `${env.NEXT_PUBLIC_APP_URL}/auth/accept-invitation?token=${token}`;

  await sendEmail({
    to: email,
    subject: "You've been invited to Skyll Platform",
    html: invitationEmailTemplate({
      invitedByName: creator.name,
      role,
      inviteUrl,
      expiresAt,
    }),
  });

  return newInvitation;
}

/**
 * Validate an invitation token
 */
export async function validateInvitation(token: string) {
  const now = new Date();

  const invite = await db.query.invitation.findFirst({
    where: (invitations, { eq }) => eq(invitations.token, token),
  });

  if (!invite) {
    return {
      valid: false,
      error: "Invalid invitation token",
    };
  }

  if (invite.used) {
    return {
      valid: false,
      error: "This invitation has already been used",
    };
  }

  if (invite.expiresAt < now) {
    return {
      valid: false,
      error: "This invitation has expired",
    };
  }

  return {
    valid: true,
    invitation: invite,
  };
}

/**
 * Mark invitation as used
 */
export async function markInvitationAsUsed(token: string, _userId: string) {
  const now = new Date();

  const [updatedInvitation] = await db
    .update(invitation)
    .set({
      used: true,
      usedAt: now,
      updatedAt: now,
    })
    .where(eq(invitation.token, token))
    .returning();

  return updatedInvitation;
}

/**
 * Get all invitations created by a user
 */
export async function getInvitationsByCreator(createdById: string) {
  return db.query.invitation.findMany({
    where: (invitations, { eq }) => eq(invitations.createdById, createdById),
    orderBy: (invitations, { desc }) => [desc(invitations.createdAt)],
  });
}

/**
 * Get all pending invitations for a client
 */
export async function getPendingInvitationsByClient(clientId: string) {
  const now = new Date();

  return db.query.invitation.findMany({
    where: (invitations, { and, eq, gt }) =>
      and(
        eq(invitations.clientId, clientId),
        eq(invitations.used, false),
        gt(invitations.expiresAt, now),
      ),
    orderBy: (invitations, { desc }) => [desc(invitations.createdAt)],
  });
}

/**
 * Cancel an invitation (soft delete by setting expiry to now)
 */
export async function cancelInvitation(invitationId: string, userId: string) {
  // Verify user has permission to cancel
  const invite = await db.query.invitation.findFirst({
    where: (invitations, { eq }) => eq(invitations.id, invitationId),
  });

  if (!invite) {
    throw new Error("Invitation not found");
  }

  const user = await db.query.user.findFirst({
    where: (users, { eq }) => eq(users.id, userId),
  });

  if (!user) {
    throw new Error("User not found");
  }

  // Only creator, admin, or editor can cancel
  if (
    invite.createdById !== userId &&
    user.role !== "admin" &&
    user.role !== "editor"
  ) {
    throw new Error("Not authorized to cancel this invitation");
  }

  const now = new Date();

  const [cancelled] = await db
    .update(invitation)
    .set({
      expiresAt: now,
      updatedAt: now,
    })
    .where(eq(invitation.id, invitationId))
    .returning();

  return cancelled;
}

/**
 * Email template for invitations
 */
function invitationEmailTemplate({
  invitedByName,
  role,
  inviteUrl,
  expiresAt,
}: {
  invitedByName: string;
  role: string;
  inviteUrl: string;
  expiresAt: Date;
}) {
  const roleDisplay = role.charAt(0).toUpperCase() + role.slice(1);
  const expiryDate = expiresAt.toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
  });

  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1.0">
      </head>
      <body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; line-height: 1.6; color: #333; max-width: 600px; margin: 0 auto; padding: 20px;">
        <div style="background-color: #f8f9fa; border-radius: 8px; padding: 30px; margin-bottom: 20px;">
          <h1 style="color: #1a1a1a; margin: 0 0 20px 0; font-size: 24px;">You've been invited!</h1>
          <p style="margin: 0 0 20px 0; color: #4a5568;">
            ${invitedByName} has invited you to join <strong>Skyll Platform</strong> as a <strong>${roleDisplay}</strong>.
          </p>
          <p style="margin: 0 0 20px 0; color: #4a5568;">
            Click the button below to accept this invitation and create your account:
          </p>
          <a href="${inviteUrl}" style="display: inline-block; background-color: #3b82f6; color: white; padding: 12px 24px; text-decoration: none; border-radius: 6px; font-weight: 500; margin: 20px 0;">
            Accept Invitation
          </a>
          <p style="margin: 20px 0 0 0; color: #718096; font-size: 14px;">
            Or copy and paste this URL into your browser:<br>
            <a href="${inviteUrl}" style="color: #3b82f6; word-break: break-all;">${inviteUrl}</a>
          </p>
          <p style="margin: 20px 0 0 0; color: #718096; font-size: 14px;">
            This invitation will expire on <strong>${expiryDate}</strong>.
          </p>
        </div>
        <p style="color: #a0aec0; font-size: 12px; text-align: center; margin-top: 30px;">
          If you didn't expect this invitation, you can safely ignore this email.
        </p>
      </body>
    </html>
  `;
}
