# Cloudflare R2 File Storage

## Overview

This implementation provides file upload, download, and management capabilities using **Cloudflare R2** (S3-compatible object storage).

**Key Benefits:**
- ✅ **Zero egress fees** (huge cost savings at scale)
- ✅ **S3-compatible API** (easy migration from/to AWS S3)
- ✅ **Global CDN included** (fast downloads worldwide)
- ✅ **Presigned URLs** for secure, direct client uploads
- ✅ **Hybrid approach** (server + client uploads)

---

## Architecture

### Option C: Hybrid Approach (Implemented)

**Small files (< 10MB):** Upload through Next.js server
- Simple API call
- Automatic database save
- Good for avatars, invoices, small documents

**Large files (> 10MB):** Direct client-to-R2 upload via presigned URLs
- Bypasses Next.js server
- Reduces server load
- Better for deliverables, videos, large images

---

## Files Created

### Core Utility
- **`src/lib/storage.ts`** (308 lines)
  - R2 client configuration
  - Helper functions: `uploadFile()`, `downloadFile()`, `deleteFile()`
  - Presigned URL generators
  - File key generation with timestamps

### API Routes

1. **`/api/files/upload`** - Server-side upload (small files)
2. **`/api/files/presigned-upload`** - Generate presigned URL (large files)
3. **`/api/files/confirm`** - Confirm presigned upload
4. **`/api/files/download/:fileId`** - Download file or get presigned URL
5. **`/api/files/:fileId`** - Get metadata (GET) or delete file (DELETE)

---

## Usage Examples

### 1. Server-Side Upload (Small Files)

**Use case:** Uploading an invoice, avatar, or small document

```typescript
// Client-side (React component)
async function uploadInvoice(file: File, projectId: string) {
  const formData = new FormData();
  formData.append('file', file);
  formData.append('projectId', projectId);

  const response = await fetch('/api/files/upload', {
    method: 'POST',
    body: formData,
  });

  const data = await response.json();
  console.log('Uploaded:', data.file);
}
```

**Response:**
```json
{
  "file": {
    "id": "uuid-here",
    "name": "invoice.pdf",
    "key": "projects/123/1234567890-abc123-invoice.pdf",
    "url": "https://your-bucket.r2.dev/projects/123/1234567890-abc123-invoice.pdf",
    "mimeType": "application/pdf",
    "size": 102400,
    "projectId": "123",
    "uploadedById": "user-id",
    "createdAt": "2025-11-05T..."
  }
}
```

---

### 2. Client-Side Upload (Large Files)

**Use case:** Uploading a large video, design file, or deliverable

**Step 1:** Request presigned URL
```typescript
async function requestUploadUrl(fileName: string, mimeType: string) {
  const response = await fetch('/api/files/presigned-upload', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      fileName,
      mimeType,
      projectId: '123',
      expiresIn: 3600, // 1 hour
    }),
  });

  return await response.json();
  // Returns: { key, uploadUrl, expiresIn, instructions }
}
```

**Step 2:** Upload directly to R2
```typescript
async function uploadToR2(file: File, uploadUrl: string, mimeType: string) {
  const response = await fetch(uploadUrl, {
    method: 'PUT',
    headers: {
      'Content-Type': mimeType,
    },
    body: file,
  });

  if (!response.ok) {
    throw new Error('Upload failed');
  }
}
```

**Step 3:** Confirm upload and save to database
```typescript
async function confirmUpload(key: string, file: File) {
  const response = await fetch('/api/files/confirm', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({
      key,
      fileName: file.name,
      mimeType: file.type,
      size: file.size,
      projectId: '123',
    }),
  });

  const data = await response.json();
  console.log('Confirmed:', data.file);
}
```

---

### 3. Download File

**Option A: Direct download (server-side)**
```typescript
async function downloadFile(fileId: string) {
  const response = await fetch(`/api/files/download/${fileId}`);
  const blob = await response.blob();

  // Trigger browser download
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'filename.pdf';
  a.click();
}
```

**Option B: Presigned download URL (client-side)**
```typescript
async function getDownloadUrl(fileId: string) {
  const response = await fetch(
    `/api/files/download/${fileId}?presigned=true&expiresIn=3600`
  );
  const data = await response.json();

  // Use downloadUrl for direct download
  window.open(data.downloadUrl, '_blank');
}
```

---

### 4. Delete File

```typescript
async function deleteFile(fileId: string) {
  const response = await fetch(`/api/files/${fileId}`, {
    method: 'DELETE',
  });

  if (response.ok) {
    console.log('File deleted from R2 and database');
  }
}
```

---

## Environment Variables

Required variables in `.env`:

```bash
# Cloudflare R2 Configuration
R2_ACCOUNT_ID=your_cloudflare_account_id
R2_ACCESS_KEY_ID=your_r2_access_key_id
R2_SECRET_ACCESS_KEY=your_r2_secret_access_key
R2_BUCKET_NAME=your_bucket_name
R2_PUBLIC_URL=https://your-bucket.r2.dev
```

---

## Database Schema

Files are stored in the `file` table:

```typescript
{
  id: string              // UUID
  name: string            // Original filename
  key: string             // R2 storage key (unique)
  url: string             // Public URL
  mimeType: string        // Content type
  size: number            // File size in bytes
  projectId?: string      // Optional project association
  ticketId?: string       // Optional ticket association
  commentId?: string      // Optional comment association
  uploadedById: string    // User who uploaded
  createdAt: timestamp    // Upload timestamp
}
```

**Indexes:**
- `file_project_id_idx` - B-Tree on projectId
- `file_ticket_id_idx` - B-Tree on ticketId
- `file_comment_id_idx` - B-Tree on commentId
- `file_uploaded_by_id_idx` - B-Tree on uploadedById
- `file_mime_type_idx` - B-Tree on mimeType
- `file_created_at_idx` - BRIN on createdAt

---

## Security

### Authentication
- ✅ All routes require authentication
- ✅ Uses `apiAuth.requireAuth(request)` from auth-utils

### Permissions (TODO)
Current implementation has permission checks commented out. To enable:

```typescript
// Example: Only file uploader, admins, or editors can delete
const canDelete =
  session.user.id === fileRecord.uploadedById ||
  session.user.role === "admin" ||
  session.user.role === "editor";

if (!canDelete) {
  return NextResponse.json({ error: "Forbidden" }, { status: 403 });
}
```

### File Size Limits
- Server uploads: **10MB max** (configurable)
- Presigned uploads: No limit (enforced by client)

### Presigned URL Expiry
- Default: **1 hour** (3600 seconds)
- Configurable per request
- Prevents long-lived access to files

---

## File Organization

Files are organized with prefixes:

```
projects/123/timestamp-random-filename.pdf
tickets/456/timestamp-random-screenshot.png
comments/789/timestamp-random-attachment.docx
files/timestamp-random-generic.jpg
```

**Prefix structure:**
- `projects/{projectId}/` - Project deliverables
- `tickets/{ticketId}/` - Bug reports, support attachments
- `comments/{commentId}/` - Comment attachments
- `files/` - Generic uploads

---

## Error Handling

All API routes return consistent error format:

```json
{
  "error": "Human-readable error message",
  "details": "Technical details or validation errors"
}
```

**Common errors:**
- `400` - Invalid request (missing file, validation failed)
- `401` - Unauthorized (not authenticated)
- `403` - Forbidden (no permission)
- `404` - File not found
- `413` - Payload too large (> 10MB for server uploads)
- `500` - Server error (R2 connection issues, etc.)

---

## Testing

### Manual Test: Server Upload

```bash
curl -X POST http://localhost:3000/api/files/upload \
  -H "Cookie: better-auth.session_token=YOUR_SESSION_TOKEN" \
  -F "file=@/path/to/test.pdf" \
  -F "projectId=test-project-123"
```

### Manual Test: Presigned Upload

```bash
# Step 1: Get presigned URL
curl -X POST http://localhost:3000/api/files/presigned-upload \
  -H "Cookie: better-auth.session_token=YOUR_SESSION_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"fileName":"test.pdf","mimeType":"application/pdf","projectId":"test-123"}'

# Step 2: Upload to presigned URL (use uploadUrl from response)
curl -X PUT "PRESIGNED_URL_HERE" \
  -H "Content-Type: application/pdf" \
  --upload-file /path/to/test.pdf

# Step 3: Confirm upload
curl -X POST http://localhost:3000/api/files/confirm \
  -H "Cookie: better-auth.session_token=YOUR_SESSION_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{"key":"KEY_FROM_STEP1","fileName":"test.pdf","mimeType":"application/pdf","size":102400,"projectId":"test-123"}'
```

---

## Future Enhancements

### Phase 2+
- [ ] Image optimization (resize, compress, thumbnails)
- [ ] Virus scanning integration
- [ ] File versioning
- [ ] Bulk upload support
- [ ] Progress tracking for large uploads
- [ ] File preview generation (PDF → image)
- [ ] Automatic cleanup of orphaned files
- [ ] File sharing with expiring links

---

## Troubleshooting

### Error: "Failed to upload file"
- Check R2 credentials in `.env`
- Verify bucket exists and is accessible
- Check R2_PUBLIC_URL is correct

### Error: "File not found in storage" (confirm endpoint)
- Ensure presigned upload completed successfully
- Check network tab for 200 response from R2 PUT request
- Verify file key matches exactly

### Downloads failing
- If using public URLs, ensure R2 bucket has public access enabled
- If using presigned URLs, check expiry hasn't passed
- Verify correct Content-Type headers

---

## Cost Optimization

**Why R2 vs S3:**
- **S3:** $0.09/GB egress (downloads)
- **R2:** $0.00/GB egress ✅

**Example savings** (100GB downloads/month):
- S3: $9/month egress
- R2: $0/month egress
- **Savings: $108/year** per 100GB

With global users downloading deliverables, R2 saves **thousands** at scale.

---

## References

- [Cloudflare R2 Docs](https://developers.cloudflare.com/r2/)
- [AWS SDK for JavaScript v3](https://docs.aws.amazon.com/AWSJavaScriptSDK/v3/latest/)
- [S3 Presigned URLs](https://docs.aws.amazon.com/AmazonS3/latest/userguide/PresignedUrlUploadObject.html)
