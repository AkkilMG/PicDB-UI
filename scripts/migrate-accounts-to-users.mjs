/**
 * Moves every OAuth link from the legacy `accounts` collection into the
 * matching `user` document, normalises roles/emails, creates lookup indexes,
 * and then drops the `accounts` collection.
 *
 * The provider link is stored on the user as:
 *
 *   providers.<provider> = { id, type, linkedAt }
 *
 * OAuth tokens are intentionally not copied into the user document.
 *
 * Usage:
 *   node scripts/migrate-accounts-to-users.mjs          # dry run (default)
 *   node scripts/migrate-accounts-to-users.mjs --apply  # write changes + drop accounts
 */
import path from "node:path";
import { fileURLToPath } from "node:url";
import dotenv from "dotenv";
import { MongoClient, ObjectId } from "mongodb";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
dotenv.config({ path: path.join(root, ".env.local") });

const apply = process.argv.includes("--apply");
const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "picdb";
const adminEmail = (process.env.ADMIN_EMAIL || "").trim().toLowerCase();

if (!uri) {
  console.error("MONGODB_URI is not configured in .env.local");
  process.exit(1);
}

const client = new MongoClient(uri);

try {
  await client.connect();
  const db = client.db(dbName);
  const users = db.collection("user");
  const accounts = db.collection("accounts");

  const accountDocs = await accounts.find({}).toArray();
  console.log(`Mode: ${apply ? "APPLY" : "DRY RUN"}`);
  console.log(`Database: ${dbName}`);
  console.log(`Legacy account links: ${accountDocs.length}`);

  let migrated = 0;
  let skipped = 0;

  for (const account of accountDocs) {
    const userId = account.userId instanceof ObjectId
      ? account.userId
      : new ObjectId(String(account.userId));
    const user = await users.findOne({ _id: userId });

    if (!user) {
      console.warn(`  skip ${account.provider}:${account.providerAccountId} - user ${userId} not found`);
      skipped++;
      continue;
    }

    console.log(
      `  ${account.provider}:${account.providerAccountId} -> ${user.email} (${userId})`
    );

    if (apply) {
      await users.updateOne(
        { _id: userId },
        {
          $set: {
            [`providers.${account.provider}`]: {
              id: account.providerAccountId,
              type: account.type,
              linkedAt: new Date(),
            },
            updatedAt: new Date(),
          },
        }
      );
    }
    migrated++;
  }

  if (apply) {
    console.log("Normalising user emails and roles...");
    const allUsers = await users.find({}).toArray();
    for (const user of allUsers) {
      const email = typeof user.email === "string" ? user.email.trim().toLowerCase() : user.email;
      const role = adminEmail && email === adminEmail ? "admin" : "user";

      await users.updateOne(
        { _id: user._id },
        {
          $set: {
            ...(email ? { email } : {}),
            role,
            updatedAt: new Date(),
          },
        }
      );
    }

    console.log("Creating indexes...");
    await users.createIndex({ email: 1 }, { name: "email_1" }).catch((error) => {
      console.warn(`  email index: ${error.message}`);
    });
    for (const provider of ["google", "github", "zoho"]) {
      await users
        .createIndex(
          { [`providers.${provider}.id`]: 1 },
          { name: `providers_${provider}_id_1`, sparse: true }
        )
        .catch((error) => {
          console.warn(`  ${provider} index: ${error.message}`);
        });
    }

    if (accountDocs.length || (await db.listCollections({ name: "accounts" }).toArray()).length) {
      await db.collection("accounts").drop().catch((error) => {
        console.warn(`  accounts drop: ${error.message}`);
      });
      console.log("Dropped accounts collection.");
    }
  }

  console.log(`Migrated: ${migrated}`);
  console.log(`Skipped: ${skipped}`);

  if (!apply) {
    console.log("\nNo changes were written. Re-run with --apply to migrate and drop accounts.");
  }
} finally {
  await client.close();
}
