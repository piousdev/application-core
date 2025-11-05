import { eq } from "drizzle-orm";
import { type NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { file } from "@/db/schema";
import { apiAuth } from "@/lib/auth-utils";
import { storage } from "@/lib/storage";

/**
 * GET /api/files/:fileId
 *
 * Get file metadata (without downloading)
 */
export async function GET(
  request: NextRequest,
  { params }: { params: Promise<{ fileId: string }> },
) {
  try {
    // Require authentication
    const { session, error } = await apiAuth.requireAuth(request);
    if (error || !session) {
      return error;
    }

    const { fileId } = await params;

    // Get file metadata from database
    const [fileRecord] = await db
      .select()
      .from(file)
      .where(eq(file.id, fileId))
      .limit(1);

    if (!fileRecord) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    // TODO: Add permission checks
    // const hasPermission = await checkFileAccess(session.user, fileRecord);
    // if (!hasPermission) {
    //   return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    // }

    return NextResponse.json({ file: fileRecord });
  } catch (error) {
    console.error("Error fetching file metadata:", error);
    return NextResponse.json(
      {
        error: "Failed to fetch file",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}

/**
 * DELETE /api/files/:fileId
 *
 * Delete file from R2 and database
 */
export async function DELETE(
  request: NextRequest,
  { params }: { params: Promise<{ fileId: string }> },
) {
  try {
    // Require authentication
    const { session, error } = await apiAuth.requireAuth(request);
    if (error || !session) {
      return error;
    }

    const { fileId } = await params;

    // Get file metadata from database
    const [fileRecord] = await db
      .select()
      .from(file)
      .where(eq(file.id, fileId))
      .limit(1);

    if (!fileRecord) {
      return NextResponse.json({ error: "File not found" }, { status: 404 });
    }

    // TODO: Add permission checks
    // Only file uploader, admins, or editors can delete
    // const canDelete =
    //   session.user.id === fileRecord.uploadedById ||
    //   session.user.role === "admin" ||
    //   session.user.role === "editor";
    // if (!canDelete) {
    //   return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    // }

    // Delete from R2
    await storage.deleteFile(fileRecord.key);

    // Delete from database
    await db.delete(file).where(eq(file.id, fileId));

    return NextResponse.json({
      message: "File deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting file:", error);
    return NextResponse.json(
      {
        error: "Failed to delete file",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
