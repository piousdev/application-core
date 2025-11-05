import { type NextRequest, NextResponse } from "next/server";
import { validateInvitation } from "@/lib/invitation";

/**
 * GET /api/invitations/validate?token=xxx
 * Validate an invitation token
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const token = searchParams.get("token");

    if (!token) {
      return NextResponse.json(
        { error: "Token parameter is required" },
        { status: 400 },
      );
    }

    const result = await validateInvitation(token);

    if (!result.valid) {
      return NextResponse.json(
        {
          valid: false,
          error: result.error,
        },
        { status: 400 },
      );
    }

    return NextResponse.json({
      valid: true,
      invitation: {
        email: result.invitation?.email,
        role: result.invitation?.role,
        clientId: result.invitation?.clientId,
        expiresAt: result.invitation?.expiresAt,
      },
    });
  } catch (error) {
    console.error("Error validating invitation:", error);

    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}
