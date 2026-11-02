/**
 * Group room end-to-end encryption helpers using WebCrypto.
 * 
 * Design:
 * - The group password is used to derive a shared symmetric key via HKDF.
 * - All members who know the password can derive the same key.
 * - Messages (title + image bytes) are encrypted client-side with AES-256-GCM.
 * - The server only ever sees ciphertext + metadata (iv, alg).
 * - On view, the client decrypts with the derived group key.
 */

const ALG = "AES-GCM";
const KEY_LENGTH = 256;
const IV_LENGTH = 12; // 96 bits for AES-GCM
const SALT_LENGTH = 16;

/**
 * Derive a 256-bit AES key from the group password + groupId using HKDF.
 */
export async function deriveGroupKey(password: string, groupId: string): Promise<CryptoKey> {
  const encoder = new TextEncoder();
  const passwordBytes = encoder.encode(password);
  const saltBytes = encoder.encode(`picdb-group-${groupId}`);
  const infoBytes = encoder.encode("picdb-group-key-v1");

  // Import the password as raw key material.
  const keyMaterial = await crypto.subtle.importKey(
    "raw",
    passwordBytes,
    { name: "PBKDF2" },
    false,
    ["deriveKey"]
  );

  // Derive an AES-GCM key using PBKDF2 (more portable than HKDF in browsers).
  const key = await crypto.subtle.deriveKey(
    {
      name: "PBKDF2",
      salt: saltBytes,
      iterations: 100_000,
      hash: "SHA-256",
    },
    keyMaterial,
    { name: ALG, length: KEY_LENGTH },
    false,
    ["encrypt", "decrypt"]
  );

  return key;
}

/**
 * Encrypt plaintext bytes with AES-256-GCM.
 * Returns { ciphertext, iv } where iv is base64-encoded.
 */
export async function encryptBytes(
  key: CryptoKey,
  plaintext: Uint8Array
): Promise<{ ciphertext: ArrayBuffer; iv: string }> {
  const iv = crypto.getRandomValues(new Uint8Array(IV_LENGTH));
  const ciphertext = await crypto.subtle.encrypt(
    { name: ALG, iv },
    key,
    plaintext
  );
  return {
    ciphertext,
    iv: arrayBufferToBase64(iv.buffer),
  };
}

/**
 * Decrypt ciphertext bytes with AES-256-GCM.
 */
export async function decryptBytes(
  key: CryptoKey,
  ciphertext: ArrayBuffer,
  ivBase64: string
): Promise<Uint8Array> {
  const iv = new Uint8Array(base64ToArrayBuffer(ivBase64));
  const plaintext = await crypto.subtle.decrypt(
    { name: ALG, iv },
    key,
    ciphertext
  );
  return new Uint8Array(plaintext);
}

/**
 * Encrypt a string (e.g., message title/filename) with AES-256-GCM.
 */
export async function encryptString(
  key: CryptoKey,
  plaintext: string
): Promise<{ ciphertext: string; iv: string }> {
  const encoder = new TextEncoder();
  const plaintextBytes = encoder.encode(plaintext);
  const { ciphertext, iv } = await encryptBytes(key, plaintextBytes);
  return {
    ciphertext: arrayBufferToBase64(ciphertext),
    iv,
  };
}

/**
 * Decrypt a base64-encoded ciphertext string.
 */
export async function decryptString(
  key: CryptoKey,
  ciphertextBase64: string,
  ivBase64: string
): Promise<string> {
  const ciphertext = base64ToArrayBuffer(ciphertextBase64);
  const plaintextBytes = await decryptBytes(key, ciphertext, ivBase64);
  const decoder = new TextDecoder();
  return decoder.decode(plaintextBytes);
}

/**
 * Encrypt a File (image) for upload.
 * Returns { encryptedFile, iv } where encryptedFile is a Blob.
 */
export async function encryptFile(
  key: CryptoKey,
  file: File
): Promise<{ encryptedFile: Blob; iv: string }> {
  const fileBytes = new Uint8Array(await file.arrayBuffer());
  const { ciphertext, iv } = await encryptBytes(key, fileBytes);
  const encryptedFile = new Blob([ciphertext], { type: "application/octet-stream" });
  return { encryptedFile, iv };
}

/**
 * Decrypt an encrypted file blob back to a File.
 */
export async function decryptFile(
  key: CryptoKey,
  encryptedBlob: Blob,
  ivBase64: string,
  originalFilename: string,
  originalType: string
): Promise<File> {
  const ciphertext = await encryptedBlob.arrayBuffer();
  const plaintextBytes = await decryptBytes(key, ciphertext, ivBase64);
  return new File([plaintextBytes], originalFilename, { type: originalType });
}

// ---- Helpers ----

function arrayBufferToBase64(buffer: ArrayBuffer): string {
  const bytes = new Uint8Array(buffer);
  let binary = "";
  for (let i = 0; i < bytes.byteLength; i++) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary);
}

function base64ToArrayBuffer(base64: string): ArrayBuffer {
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes.buffer;
}
