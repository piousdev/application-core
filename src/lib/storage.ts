import {
  DeleteObjectCommand,
  GetObjectCommand,
  PutObjectCommand,
  S3Client,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { env } from "./env";

/**
 * Cloudflare R2 client (S3-compatible)
 *
 * R2 provides:
 * - Zero egress fees (huge cost savings at scale)
 * - S3-compatible API
 * - Global CDN included
 * - Presigned URLs for secure uploads/downloads
 */
const r2Client = new S3Client({
  region: "auto", // R2 uses "auto" region
  endpoint: `https://${env.R2_ACCOUNT_ID}.r2.cloudflarestorage.com`,
  credentials: {
    accessKeyId: env.R2_ACCESS_KEY_ID,
    secretAccessKey: env.R2_SECRET_ACCESS_KEY,
  },
});

/**
 * R2 connection event handlers (for debugging)
 */
console.log("✅ R2 client initialized");

/**
 * Generate unique file key with timestamp and random suffix
 */
function generateFileKey(fileName: string, prefix = ""): string {
  const timestamp = Date.now();
  const randomSuffix = Math.random().toString(36).substring(2, 8);
  const sanitizedName = fileName.replace(/[^a-zA-Z0-9.-]/g, "_");
  const key = prefix
    ? `${prefix}/${timestamp}-${randomSuffix}-${sanitizedName}`
    : `${timestamp}-${randomSuffix}-${sanitizedName}`;
  return key;
}

/**
 * Get public URL for a file
 * Note: Only works if R2 bucket has public access enabled
 */
function getPublicUrl(key: string): string {
  return `${env.R2_PUBLIC_URL}/${key}`;
}

/**
 * File upload parameters
 */
interface UploadFileParams {
  file: Buffer | Uint8Array | Blob | string;
  fileName: string;
  mimeType: string;
  prefix?: string; // Optional folder prefix (e.g., "invoices", "tickets/123")
}

/**
 * Presigned URL parameters
 */
interface PresignedUrlParams {
  key: string;
  expiresIn?: number; // Seconds (default: 3600 = 1 hour)
}

/**
 * Upload file parameters for presigned URLs
 */
interface PresignedUploadParams {
  fileName: string;
  mimeType: string;
  prefix?: string;
  expiresIn?: number; // Seconds (default: 3600 = 1 hour)
}

/**
 * Cloudflare R2 storage helpers
 */
export const storage = {
  /**
   * Upload file to R2 (server-side)
   * Use for small files or when you need immediate confirmation
   */
  async uploadFile({
    file,
    fileName,
    mimeType,
    prefix = "",
  }: UploadFileParams): Promise<{ key: string; url: string }> {
    try {
      const key = generateFileKey(fileName, prefix);

      // Convert file to Buffer if needed
      let body: Buffer;
      if (file instanceof Buffer) {
        body = file;
      } else if (file instanceof Uint8Array) {
        body = Buffer.from(file);
      } else if (file instanceof Blob) {
        body = Buffer.from(await file.arrayBuffer());
      } else if (typeof file === "string") {
        body = Buffer.from(file);
      } else {
        throw new Error("Invalid file type");
      }

      const command = new PutObjectCommand({
        Bucket: env.R2_BUCKET_NAME,
        Key: key,
        Body: body,
        ContentType: mimeType,
      });

      await r2Client.send(command);

      const url = getPublicUrl(key);

      return { key, url };
    } catch (error) {
      console.error("Error uploading file to R2:", error);
      throw new Error(
        `Failed to upload file: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  },

  /**
   * Generate presigned URL for client-side upload
   * Use for large files to avoid going through Next.js server
   *
   * Client must upload with exact Content-Type header
   */
  async getPresignedUploadUrl({
    fileName,
    mimeType,
    prefix = "",
    expiresIn = 3600, // 1 hour
  }: PresignedUploadParams): Promise<{ key: string; uploadUrl: string }> {
    try {
      const key = generateFileKey(fileName, prefix);

      const command = new PutObjectCommand({
        Bucket: env.R2_BUCKET_NAME,
        Key: key,
        ContentType: mimeType,
      });

      const uploadUrl = await getSignedUrl(r2Client, command, {
        expiresIn,
        // Ensure Content-Type is signed into the URL
        signableHeaders: new Set(["content-type"]),
      });

      return { key, uploadUrl };
    } catch (error) {
      console.error("Error generating presigned upload URL:", error);
      throw new Error(
        `Failed to generate upload URL: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  },

  /**
   * Generate presigned URL for secure download
   * Use when you need temporary access to a file
   */
  async getPresignedDownloadUrl({
    key,
    expiresIn = 3600, // 1 hour
  }: PresignedUrlParams): Promise<string> {
    try {
      const command = new GetObjectCommand({
        Bucket: env.R2_BUCKET_NAME,
        Key: key,
      });

      const downloadUrl = await getSignedUrl(r2Client, command, {
        expiresIn,
      });

      return downloadUrl;
    } catch (error) {
      console.error("Error generating presigned download URL:", error);
      throw new Error(
        `Failed to generate download URL: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  },

  /**
   * Download file from R2 (server-side)
   * Returns file as Buffer
   */
  async downloadFile(key: string): Promise<Buffer> {
    try {
      const command = new GetObjectCommand({
        Bucket: env.R2_BUCKET_NAME,
        Key: key,
      });

      const response = await r2Client.send(command);

      if (!response.Body) {
        throw new Error("No file body returned from R2");
      }

      // Convert stream to Buffer
      const chunks: Uint8Array[] = [];
      for await (const chunk of response.Body as AsyncIterable<Uint8Array>) {
        chunks.push(chunk);
      }

      return Buffer.concat(chunks);
    } catch (error) {
      console.error("Error downloading file from R2:", error);
      throw new Error(
        `Failed to download file: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  },

  /**
   * Delete file from R2
   */
  async deleteFile(key: string): Promise<void> {
    try {
      const command = new DeleteObjectCommand({
        Bucket: env.R2_BUCKET_NAME,
        Key: key,
      });

      await r2Client.send(command);
    } catch (error) {
      console.error("Error deleting file from R2:", error);
      throw new Error(
        `Failed to delete file: ${error instanceof Error ? error.message : "Unknown error"}`,
      );
    }
  },

  /**
   * Check if file exists in R2
   */
  async fileExists(key: string): Promise<boolean> {
    try {
      const command = new GetObjectCommand({
        Bucket: env.R2_BUCKET_NAME,
        Key: key,
      });

      await r2Client.send(command);
      return true;
    } catch (_error) {
      // HeadObject returns 404 if file doesn't exist
      return false;
    }
  },

  /**
   * Get public URL for a file
   * Only works if bucket has public access enabled
   */
  getPublicUrl,

  /**
   * Generate file key (exposed for testing)
   */
  generateFileKey,
};

/**
 * Graceful shutdown
 */
process.on("SIGTERM", async () => {
  console.log("SIGTERM signal received: closing R2 connection");
  r2Client.destroy();
});

process.on("SIGINT", async () => {
  console.log("SIGINT signal received: closing R2 connection");
  r2Client.destroy();
});

export default storage;
