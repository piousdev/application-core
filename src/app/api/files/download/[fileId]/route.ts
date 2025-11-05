import { eq } from "drizzle-orm";
import { type NextRequest, NextResponse } from "next/server";
import { db } from "@/db";
import { file } from "@/db/schema";
import { apiAuth } from "@/lib/auth-utils";
import { storage } from "@/lib/storage";

/**
 * GET /api/files/download/:fileId
 *
 * Download file or get presigned download URL
 *
 * Query params:
 * - presigned=true (optional): Return presigned URL instead of file
 * - expiresIn=3600 (optional): URL expiration in seconds (default: 1 hour)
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

    // TODO: Add permission checks here
    // - Admins and Editors can download any file
    // - Clients can only download files from their projects/tickets
    // Example:
    // const hasPermission = await checkFileAccess(session.user, fileRecord);
    // if (!hasPermission) {
    //   return NextResponse.json({ error: "Forbidden" }, { status: 403 });
    // }

    // Check if presigned URL is requested
    const searchParams = request.nextUrl.searchParams;
    const presigned = searchParams.get("presigned") === "true";
    const expiresIn = Number.parseInt(
      searchParams.get("expiresIn") || "3600",
      10,
    );

    if (presigned) {
      // Generate presigned download URL
      const downloadUrl = await storage.getPresignedDownloadUrl({
        key: fileRecord.key,
        expiresIn,
      });

      return NextResponse.json({
        downloadUrl,
        expiresIn,
        fileName: fileRecord.name,
        mimeType: fileRecord.mimeType,
        size: fileRecord.size,
      });
    }

    // Download file directly (server-side)
    const fileBuffer = await storage.downloadFile(fileRecord.key);

    return new NextResponse(fileBuffer as BodyInit, {
      headers: {
        "Content-Type": fileRecord.mimeType,
        "Content-Disposition": `attachment; filename="${fileRecord.name}"`,
        "Content-Length": fileRecord.size.toString(),
      },
    });
  } catch (error) {
    console.error("Error downloading file:", error);
    return NextResponse.json(
      {
        error: "Failed to download file",
        details: error instanceof Error ? error.message : "Unknown error",
      },
      { status: 500 },
    );
  }
}
