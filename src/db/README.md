# Database Setup Guide

This guide covers database migrations and seeding for the Skyll platform.

## Quick Start

### 1. Set up environment variables

Copy `.env.example` to `.env` and fill in your database credentials:

```bash
cp .env.example .env
```

Required variables:
- `DATABASE_URL`: Your Neon PostgreSQL connection string
- `ADMIN_EMAIL`: Email for the initial admin user
- `ADMIN_PASSWORD`: Password for the initial admin user (min 8 characters)
- `ADMIN_NAME`: (Optional) Name for the admin user

### 2. Run migrations

Apply the database schema to your Neon database:

```bash
pnpm db:push
```

Or generate and apply migrations:

```bash
pnpm db:generate  # Generate migration SQL
pnpm db:migrate   # Apply migrations
```

### 3. Seed initial admin user

Create the first admin user:

```bash
pnpm db:seed
```

This will:
- ✅ Create an admin user with the credentials from `.env`
- ✅ Hash the password using scrypt (same as Better Auth)
- ✅ Set email as verified
- ✅ Set role as "admin"

**Note:** If the user already exists, the script will exit gracefully without creating duplicates.

## Available Scripts

| Command | Description |
|---------|-------------|
| `pnpm db:generate` | Generate migration files from schema changes |
| `pnpm db:migrate` | Apply pending migrations to database |
| `pnpm db:push` | Push schema directly to database (dev) |
| `pnpm db:studio` | Open Drizzle Studio (database GUI) |
| `pnpm db:seed` | Seed initial admin user |

## Database Schema

The schema is organized following Single Responsibility Principle:

- `schema/enums.ts` - PostgreSQL enums
- `schema/user.ts` - User authentication table
- `schema/session.ts` - User sessions (Better Auth)
- `schema/account.ts` - OAuth/credential accounts
- `schema/verification.ts` - Email verification tokens
- `schema/invitation.ts` - Invitation system (7-day expiry)
- `schema/client.ts` - Client companies
- `schema/user-to-client.ts` - User-client associations
- `schema/project.ts` - Projects
- `schema/ticket.ts` - Support/bug tickets
- `schema/comment.ts` - Ticket/project comments
- `schema/file.ts` - File attachments
- `schema/relations.ts` - Drizzle ORM relations

## Optimizations

The schema includes 2025 best practices for 1M+ users:

### Indexes (70+ total)
- **B-Tree indexes**: Foreign keys, enums, frequently queried columns
- **BRIN indexes**: Timestamp columns (99% space savings vs B-Tree)
- **GIN indexes**: Full-text search on ticket/comment content
- **Composite indexes**: Common query patterns (e.g., `client_id + status`)

### Constraints
- **VARCHAR limits**: Email (255), URLs (2048), tokens (512), etc.
- **Unique constraints**: Emails, tokens, junction table composite keys
- **Check constraints**: Email format validation, positive file sizes
- **Foreign keys**: Proper ON DELETE behaviors (cascade/set null)

## Drizzle Studio

View and edit your database with Drizzle Studio:

```bash
pnpm db:studio
```

Opens at `https://local.drizzle.studio`

## Migration Workflow

### Development

Use `db:push` for rapid iteration:

```bash
# 1. Edit schema files in src/db/schema/
# 2. Push changes directly
pnpm db:push
```

### Production

Use proper migrations:

```bash
# 1. Edit schema files
# 2. Generate migration
pnpm db:generate

# 3. Review migration in src/db/migrations/
# 4. Apply migration
pnpm db:migrate
```

## Security Notes

- Passwords are hashed using **scrypt** (Node.js crypto, same as Better Auth)
- Admin credentials in `.env` should **never** be committed to version control
- The seed script validates email format and password strength (min 8 chars)
- After seeding, you can remove `ADMIN_*` vars from `.env` (only needed for seed)

## Troubleshooting

### "User already exists"

The seed script prevents duplicate users. If you see this message, the admin user was already created. You can:
- Use the existing credentials
- Or manually delete the user from the database and re-run the seed

### "DATABASE_URL not found"

Make sure you've created `.env` from `.env.example` and filled in `DATABASE_URL`.

### Migration conflicts

If you have migration conflicts:

```bash
# Reset migrations (dev only!)
rm -rf src/db/migrations/
pnpm db:generate
pnpm db:push
```

**Warning:** This will drop all data. Only use in development!
