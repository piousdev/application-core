import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { apiAuth } from "@/lib/auth-utils";
import { storage } from "@/lib/storage";

/**
 * POST /api/files/presigned-upload
 *
 * Generate presigned URL for client-side direct upload to R2
 * Use for large files (> 10MB) to avoid going through Next.js server
 *
 * Request body:
 * - fileName: string
 * - mimeType: string
 * - projectId?: string (optional)
 * - ticketId?: string (optional)
 * - commentId?: string (optional)
 *
 * Response:
 * - key: string (R2 storage key)
 * - uploadUrl: string (presigned URL for PUT request)
 * - expiresIn: number (seconds until URL expires)
 */

const requestSchema = z.object({
  fileName: z.string().min(1).max(255),
  mimeType: z.string().min(1),
  projectId: z.string().optional(),
  ticketId: z.string().optional(),
  commentId: z.string().optional(),
  expiresIn: z.number().min(60).max(3600).optional(), // 1 min to 1 hour
});

export async function POST(request: NextRequest) {
  try {
    // Require authentication
    const { session, error } = await apiAuth.requireAuth(request);
    if (error || !session) {
      return error;
    }

    // Parse and validate request body
    const body = await request.json();
    const validation = requestSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        {
          error: "Invalid request body",
          details: validation.error.issues,
        },
        { status: 400 },
      );
    }

    const { fileName, mimeType, projectId, ticketId, commentId, expiresIn } =
      validation.data;

    // Determine prefix based on context
    let prefix = "files";
    if (projectId) prefix = `projects/${projectId}`;
    else if (ticketId) prefix = `tickets/${ticketId}`;
    else if (commentId) prefix = `comments/${commentId}`;

    // Generate presigned upload URL
    const { key, uploadUrl } = await storage.getPresignedUploadUrl({
      fileName,
      mimeType,
      prefix,
      expiresIn,
    });

    return NextResponse.json({
      key,
      uploadUrl,
      expiresIn: expiresIn || 3600,
      instructions: {
        method: "PUT",
        headers: {
          "Content-Type": mimeType,
        },
        note: "After upload completes, call POST /api/files/confirm with the key to save to database",
      },
    });
  } catch (error) {
    console.error("Error generating presigned upload URL:", error);
    return NextResponse.json(
      {
        error: "Failed to generate upload URL",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
