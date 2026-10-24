import type { Adapter, AdapterAccount, AdapterUser } from "@auth/core/adapters"
import { ObjectId } from "mongodb"
import { getMongoClient } from "@/lib/mongoConnect"
import { isOAuthProvider, normalizeEmail } from "@/lib/identity"

const USER_COLLECTION = "user"

function toObjectId(value: string | ObjectId | null | undefined): ObjectId | null {
  if (value instanceof ObjectId) return value
  if (typeof value === "string" && ObjectId.isValid(value)) return new ObjectId(value)
  return null
}

function escapeRegExp(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")
}

function toAdapterUser(document: Record<string, any>): AdapterUser {
  const { _id, ...rest } = document
  return {
    ...rest,
    id: _id.toString(),
    email: rest.email ?? "",
    emailVerified: rest.emailVerified ?? null,
  } as AdapterUser
}

async function findUserByEmail(email: string) {
  const normalized = normalizeEmail(email)
  if (!normalized) return null

  const db = await getMongoClient()
  const users = db.collection(USER_COLLECTION)
  const exact = await users.findOne({ email: normalized })
  if (exact) return exact

  return users.findOne({
    email: { $regex: `^${escapeRegExp(normalized)}$`, $options: "i" },
  })
}

export const mongoAuthAdapter: Adapter = {
  async createUser(data) {
    const db = await getMongoClient()
    const now = new Date()
    const document = {
      _id: new ObjectId(),
      name: data.name ?? null,
      email: normalizeEmail(data.email) || data.email,
      image: data.image ?? null,
      emailVerified: data.emailVerified ?? null,
      role: "user",
      accountType: "account",
      status: "active",
      restrictions: {},
      warnings: [],
      providers: {},
      groupUploadBytes: 0,
      groupUploadCount: 0,
      security: { recentSessions: [] },
      createdAt: now,
      updatedAt: now,
    }

    await db.collection(USER_COLLECTION).insertOne(document)
    return toAdapterUser(document)
  },

  async getUser(id) {
    const _id = toObjectId(id)
    if (!_id) return null

    const db = await getMongoClient()
    const user = await db.collection(USER_COLLECTION).findOne({ _id })
    return user ? toAdapterUser(user) : null
  },

  async getUserByEmail(email) {
    const user = await findUserByEmail(email)
    return user ? toAdapterUser(user) : null
  },

  async getUserByAccount({ provider, providerAccountId }) {
    if (!isOAuthProvider(provider) || !providerAccountId) return null

    const db = await getMongoClient()
    const user = await db.collection(USER_COLLECTION).findOne({
      [`providers.${provider}.id`]: providerAccountId,
    })
    return user ? toAdapterUser(user) : null
  },

  async updateUser(data) {
    const _id = toObjectId(data.id)
    if (!_id) throw new Error("Invalid user id")

    const { id, ...updates } = data as AdapterUser & Record<string, any>
    if (updates.email) updates.email = normalizeEmail(updates.email)
    updates.updatedAt = new Date()

    const db = await getMongoClient()
    const user = await db
      .collection(USER_COLLECTION)
      .findOneAndUpdate({ _id }, { $set: updates }, { returnDocument: "after" })

    if (!user) throw new Error("User not found")
    return toAdapterUser(user)
  },

  async deleteUser(id) {
    const _id = toObjectId(id)
    if (!_id) return

    const db = await getMongoClient()
    await db.collection(USER_COLLECTION).deleteOne({ _id })
  },

  async linkAccount(account: AdapterAccount) {
    const _id = toObjectId(account.userId)
    if (!_id || !isOAuthProvider(account.provider)) return

    const now = new Date()
    const db = await getMongoClient()
    const result = await db.collection(USER_COLLECTION).updateOne(
      { _id },
      {
        $set: {
          [`providers.${account.provider}`]: {
            id: account.providerAccountId,
            type: account.type,
            linkedAt: now,
          },
          updatedAt: now,
        },
      }
    )

    if (!result.matchedCount) throw new Error("User not found while linking account")
  },

  async unlinkAccount({ provider, providerAccountId }) {
    if (!isOAuthProvider(provider) || !providerAccountId) return

    const db = await getMongoClient()
    await db.collection(USER_COLLECTION).updateOne(
      { [`providers.${provider}.id`]: providerAccountId },
      {
        $unset: { [`providers.${provider}`]: "" },
        $set: { updatedAt: new Date() },
      }
    )
  },
}
