import { randomUUID } from "node:crypto";
import { type NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { db } from "@/db";
import { file } from "@/db/schema";
import { apiAuth } from "@/lib/auth-utils";
import { storage } from "@/lib/storage";

/**
 * POST /api/files/confirm
 *
 * Confirm file upload and save metadata to database
 * Call this AFTER uploading to presigned URL
 *
 * Request body:
 * - key: string (R2 storage key from presigned URL response)
 * - fileName: string
 * - mimeType: string
 * - size: number (file size in bytes)
 * - projectId?: string (optional)
 * - ticketId?: string (optional)
 * - commentId?: string (optional)
 */

const requestSchema = z.object({
  key: z.string().min(1),
  fileName: z.string().min(1).max(255),
  mimeType: z.string().min(1),
  size: z.number().int().positive(),
  projectId: z.string().optional(),
  ticketId: z.string().optional(),
  commentId: z.string().optional(),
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

    const { key, fileName, mimeType, size, projectId, ticketId, commentId } =
      validation.data;

    // Verify file exists in R2
    const exists = await storage.fileExists(key);
    if (!exists) {
      return NextResponse.json(
        {
          error: "File not found in storage",
          details: "Upload may have failed or key is incorrect",
        },
        { status: 404 },
      );
    }

    // Get public URL
    const url = storage.getPublicUrl(key);

    // Save to database
    const fileId = randomUUID();
    const [newFile] = await db
      .insert(file)
      .values({
        id: fileId,
        name: fileName,
        key,
        url,
        mimeType,
        size,
        projectId: projectId || null,
        ticketId: ticketId || null,
        commentId: commentId || null,
        uploadedById: session.user.id,
      })
      .returning();

    return NextResponse.json(
      {
        file: newFile,
        message: "File confirmed successfully",
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error confirming file upload:", error);
    return NextResponse.json(
      {
        error: "Failed to confirm file upload",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
