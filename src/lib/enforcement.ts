import { ObjectId } from "mongodb";
import { findIdentityById, UserIdentity, toObjectId } from "@/lib/userServer";

export type EnforcementAction = "upload" | "group" | "signin" | "account";

export interface EnforcementResult {
  allowed: boolean;
  code?: "BANNED" | "UPLOAD_BLOCKED" | "GROUP_BLOCKED" | "NOT_FOUND";
  message?: string;
  status: string;
  warnings: number;
}

export function evaluateIdentity(user: UserIdentity | null, action: EnforcementAction): EnforcementResult {
  if (!user) {
    return {
      allowed: false,
      code: "NOT_FOUND",
      message: "Account not found.",
      status: "missing",
      warnings: 0,
    };
  }

  const status = user.status || "active";
  const warnings = Array.isArray(user.warnings) ? user.warnings.length : 0;

  if (status === "banned") {
    return {
      allowed: false,
      code: "BANNED",
      message: "This account has been banned. Contact support if you believe this is a mistake.",
      status,
      warnings,
    };
  }

  if (action === "signin" || action === "account") {
    return { allowed: true, status, warnings };
  }

  if (action === "upload" && user.restrictions?.uploadBlocked) {
    return {
      allowed: false,
      code: "UPLOAD_BLOCKED",
      message: "Uploads are disabled for this account. Contact support for help.",
      status,
      warnings,
    };
  }

  if (action === "group" && user.restrictions?.groupBlocked) {
    return {
      allowed: false,
      code: "GROUP_BLOCKED",
      message: "Group uploads are disabled for this account. Contact support for help.",
      status,
      warnings,
    };
  }

  return { allowed: true, status, warnings };
}

export async function enforceIdentity(
  userId: string | ObjectId | null | undefined,
  action: EnforcementAction
): Promise<EnforcementResult> {
  const objectId = toObjectId(userId);
  if (!objectId) {
    return evaluateIdentity(null, action);
  }

  const user = await findIdentityById(objectId);
  return evaluateIdentity(user, action);
}
