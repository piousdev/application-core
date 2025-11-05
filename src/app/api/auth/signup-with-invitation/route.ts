import { randomBytes, randomUUID, scrypt } from "node:crypto";
import { promisify } from "node:util";
import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { account, user, userToClient } from "@/db/schema";
import { markInvitationAsUsed, validateInvitation } from "@/lib/invitation";

const scryptAsync = promisify(scrypt);

/**
 * Hash password using scrypt (same as Better Auth default)
 */
async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const derivedKey = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${salt}:${derivedKey.toString("hex")}`;
}

/**
 * POST /api/auth/signup-with-invitation
 * Sign up a user using an invitation token
 */
export async function POST(request: NextRequest) {
  try {
    // Validate request body
    const bodySchema = z.object({
      token: z.string().min(1, "Invitation token is required"),
      name: z.string().min(1, "Name is required"),
      password: z
        .string()
        .min(8, "Password must be at least 8 characters")
        .max(128, "Password must be less than 128 characters"),
    });

    const body = await request.json();
    const validation = bodySchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Validation error",
          details: validation.error.format(),
        },
        { status: 400 },
      );
    }

    const { token, name, password } = validation.data;

    // Validate invitation
    const inviteResult = await validateInvitation(token);

    if (!inviteResult.valid || !inviteResult.invitation) {
      return NextResponse.json({ error: inviteResult.error }, { status: 400 });
    }

    const invite = inviteResult.invitation;

    // Check if user already exists
    const existingUser = await db.query.user.findFirst({
      where: (users, { eq }) => eq(users.email, invite.email),
    });

    if (existingUser) {
      return NextResponse.json(
        { error: "User with this email already exists" },
        { status: 400 },
      );
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Create user with role from invitation
    const userId = randomUUID();
    const [newUser] = await db
      .insert(user)
      .values({
        id: userId,
        email: invite.email,
        name,
        emailVerified: false, // Will be verified via email
        role: invite.role,
        image: null,
      })
      .returning();

    // Create account for email/password authentication
    await db.insert(account).values({
      id: randomUUID(),
      userId,
      accountId: invite.email,
      providerId: "credential",
      password: hashedPassword,
    });

    // If invitation has a client, associate user with client
    if (invite.clientId) {
      await db.insert(userToClient).values({
        id: randomUUID(),
        userId,
        clientId: invite.clientId,
        isPrimaryContact: false,
      });
    }

    // Mark invitation as used
    await markInvitationAsUsed(token, userId);

    return NextResponse.json(
      {
        success: true,
        message:
          "Account created successfully. Please check your email to verify your account.",
        user: {
          id: newUser.id,
          email: newUser.email,
          name: newUser.name,
          role: newUser.role,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error signing up with invitation:", error);

    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
