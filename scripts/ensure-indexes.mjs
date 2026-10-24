import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || "picdb";

if (!uri) {
  console.error("Missing MONGODB_URI");
  process.exit(1);
}

const client = new MongoClient(uri);

async function main() {
  await client.connect();
  const db = client.db(dbName);

  await db.collection("user").createIndex({ email: 1 }, { sparse: true });
  await db.collection("user").createIndex(
    { usernameNormalized: 1 },
    { unique: true, partialFilterExpression: { usernameNormalized: { $type: "string" } } }
  );
  await db.collection("user").createIndex({ "providers.google.id": 1 }, { sparse: true });
  await db.collection("user").createIndex({ "providers.github.id": 1 }, { sparse: true });
  await db.collection("user").createIndex({ "providers.zoho.id": 1 }, { sparse: true });

  await db.collection("auth_tokens").createIndex({ tokenHash: 1 }, { unique: true });
  await db.collection("auth_tokens").createIndex({ expiresAt: 1 }, { expireAfterSeconds: 0 });
  await db.collection("auth_tokens").createIndex({ userId: 1, usedAt: 1 });

  await db.collection("rate_limits").createIndex({ resetAt: 1 }, { expireAfterSeconds: 0 });

  console.log("Indexes ensured");
  await client.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
