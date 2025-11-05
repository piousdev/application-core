import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { auth } from "@/lib/auth";
import { createInvitation, getInvitationsByCreator } from "@/lib/invitation";

/**
 * POST /api/invitations
 * Create a new invitation (Admin and Editor only)
 */
export async function POST(request: NextRequest) {
  try {
    // Get session from Better Auth
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check if user is admin or editor
    const userRole = session.user.role as string;
    if (userRole !== "admin" && userRole !== "editor") {
      return NextResponse.json(
        { error: "Only admin and editor roles can create invitations" },
        { status: 403 },
      );
    }

    // Validate request body
    const bodySchema = z.object({
      email: z.string().email("Invalid email address"),
      role: z.enum(["admin", "editor", "client"], {
        message: "Role must be admin, editor, or client",
      }),
      clientId: z.string().optional(),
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

    const { email, role, clientId } = validation.data;

    // Create invitation
    const invitation = await createInvitation({
      email,
      role,
      clientId,
      createdById: session.user.id,
    });

    return NextResponse.json(
      {
        success: true,
        invitation: {
          id: invitation.id,
          email: invitation.email,
          role: invitation.role,
          expiresAt: invitation.expiresAt,
          clientId: invitation.clientId,
        },
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error creating invitation:", error);

    if (error instanceof Error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

/**
 * GET /api/invitations
 * Get all invitations created by the current user
 */
export async function GET(request: NextRequest) {
  try {
    // Get session from Better Auth
    const session = await auth.api.getSession({
      headers: request.headers,
    });

    if (!session) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    // Check if user is admin or editor
    const userRole = session.user.role as string;
    if (userRole !== "admin" && userRole !== "editor") {
      return NextResponse.json(
        { error: "Only admin and editor roles can view invitations" },
        { status: 403 },
      );
    }

    // Get invitations
    const invitations = await getInvitationsByCreator(session.user.id);

    return NextResponse.json({
      success: true,
      invitations,
    });
  } catch (error) {
    console.error("Error fetching invitations:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
