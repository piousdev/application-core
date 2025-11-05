import { randomUUID } from "node:crypto";
import { type NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { file } from "@/db/schema";
import { apiAuth } from "@/lib/auth-utils";
import { storage } from "@/lib/storage";

/**
 * POST /api/files/upload
 *
 * Upload file to R2 (server-side upload)
 * Use for small files (< 10MB recommended)
 *
 * Request body (multipart/form-data):
 * - file: File
 * - projectId?: string (optional)
 * - ticketId?: string (optional)
 * - commentId?: string (optional)
 */
export async function POST(request: NextRequest) {
  try {
    // Require authentication
    const { session, error } = await apiAuth.requireAuth(request);
    if (error || !session) {
      return error;
    }

    // Parse form data
    const formData = await request.formData();
    const fileUpload = formData.get("file") as File | null;
    const projectId = formData.get("projectId") as string | null;
    const ticketId = formData.get("ticketId") as string | null;
    const commentId = formData.get("commentId") as string | null;

    if (!fileUpload) {
      return NextResponse.json({ error: "No file provided" }, { status: 400 });
    }

    // Validate file size (10MB limit for server uploads)
    const maxSize = 10 * 1024 * 1024; // 10MB
    if (fileUpload.size > maxSize) {
      return NextResponse.json(
        {
          error: "File too large. Use presigned upload for files over 10MB",
          maxSize,
        },
        { status: 413 },
      );
    }

    // Convert File to Buffer
    const arrayBuffer = await fileUpload.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    // Determine prefix based on context
    let prefix = "files";
    if (projectId) prefix = `projects/${projectId}`;
    else if (ticketId) prefix = `tickets/${ticketId}`;
    else if (commentId) prefix = `comments/${commentId}`;

    // Upload to R2
    const { key, url } = await storage.uploadFile({
      file: buffer,
      fileName: fileUpload.name,
      mimeType: fileUpload.type || "application/octet-stream",
      prefix,
    });

    // Save to database
    const fileId = randomUUID();
    const [newFile] = await db
      .insert(file)
      .values({
        id: fileId,
        name: fileUpload.name,
        key,
        url,
        mimeType: fileUpload.type || "application/octet-stream",
        size: fileUpload.size,
        projectId: projectId || null,
        ticketId: ticketId || null,
        commentId: commentId || null,
        uploadedById: session.user.id,
      })
      .returning();

    return NextResponse.json(
      {
        file: newFile,
        message: "File uploaded successfully",
      },
      { status: 201 },
    );
  } catch (error) {
    console.error("Error uploading file:", error);
    return NextResponse.json(
      {
        error: "Failed to upload file",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
