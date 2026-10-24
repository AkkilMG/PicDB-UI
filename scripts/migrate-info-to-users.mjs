import { MongoClient, ObjectId } from "mongodb";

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
  const info = db.collection("info");
  const users = db.collection("user");

  const items = await info.find({}).toArray();
  console.log(`Found ${items.length} info documents`);

  for (const item of items) {
    const id = item._id;
    if (!ObjectId.isValid(id)) continue;

    const existing = await users.findOne({ _id: new ObjectId(id) });
    if (existing) {
      console.log(`Skip ${id} (already exists in user)`);
      continue;
    }

    const username = item.username || item.name || `user-${id.toString().slice(-6)}`;
    const usernameNormalized = String(username).trim().toLowerCase();

    await users.insertOne({
      _id: new ObjectId(id),
      accountType: "guest",
      username,
      usernameNormalized,
      name: username,
      status: "active",
      restrictions: {},
      warnings: [],
      providers: {},
      groupUploadBytes: 0,
      groupUploadCount: 0,
      security: { recentSessions: [] },
      createdAt: item.createdAt ? new Date(item.createdAt) : new Date(),
      updatedAt: new Date(),
    });
    console.log(`Migrated ${id} as guest ${usernameNormalized}`);
  }

  console.log("Migration complete");
  await client.close();
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
