import { randomBytes, randomUUID, scrypt } from "node:crypto";
import { promisify } from "node:util";
import { db } from "./index";
import { account, user } from "./schema";

const scryptAsync = promisify(scrypt);

/**
 * Hash password using scrypt (same as Better Auth default)
 * Format: salt:hashedPassword (both in hex)
 */
async function hashPassword(password: string): Promise<string> {
  const salt = randomBytes(16).toString("hex");
  const derivedKey = (await scryptAsync(password, salt, 64)) as Buffer;
  return `${salt}:${derivedKey.toString("hex")}`;
}

async function seed() {
  try {
    console.log("🌱 Starting database seed...\n");

    // Get admin credentials from environment variables
    const adminEmail = process.env.ADMIN_EMAIL;
    const adminPassword = process.env.ADMIN_PASSWORD;
    const adminName = process.env.ADMIN_NAME || "Admin User";

    if (!adminEmail || !adminPassword) {
      console.error(
        "❌ Error: ADMIN_EMAIL and ADMIN_PASSWORD must be set in .env",
      );
      console.log("\nExample:");
      console.log("  ADMIN_EMAIL=admin@example.com");
      console.log("  ADMIN_PASSWORD=your_secure_password");
      console.log("  ADMIN_NAME=Admin User (optional)\n");
      process.exit(1);
    }

    // Validate email format
    const emailRegex = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;
    if (!emailRegex.test(adminEmail)) {
      console.error("❌ Error: Invalid email format");
      process.exit(1);
    }

    // Validate password strength (minimum 8 characters)
    if (adminPassword.length < 8) {
      console.error("❌ Error: Password must be at least 8 characters long");
      process.exit(1);
    }

    // Check if admin user already exists
    const existingUser = await db.query.user.findFirst({
      where: (users, { eq }) => eq(users.email, adminEmail),
    });

    if (existingUser) {
      console.log(`⚠️  User with email ${adminEmail} already exists`);
      console.log(`   User ID: ${existingUser.id}`);
      console.log(`   Role: ${existingUser.role}\n`);
      process.exit(0);
    }

    console.log("Creating admin user...");
    console.log(`  Email: ${adminEmail}`);
    console.log(`  Name: ${adminName}`);
    console.log(`  Role: admin\n`);

    // Hash the password
    const hashedPassword = await hashPassword(adminPassword);

    // Create admin user
    const userId = randomUUID();
    await db.insert(user).values({
      id: userId,
      email: adminEmail,
      name: adminName,
      emailVerified: true, // Admin is pre-verified
      role: "admin",
      image: null,
    });

    // Create account record for email/password authentication
    await db.insert(account).values({
      id: randomUUID(),
      userId: userId,
      accountId: adminEmail,
      providerId: "credential", // Better Auth's email/password provider
      password: hashedPassword,
    });

    console.log("✅ Admin user created successfully!\n");
    console.log("You can now sign in with:");
    console.log(`  Email: ${adminEmail}`);
    console.log(`  Password: [the password you provided]\n`);

    process.exit(0);
  } catch (error) {
    console.error("❌ Error seeding database:", error);
    process.exit(1);
  }
}

// Run seed
void seed();
