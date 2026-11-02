import dotenv from 'dotenv';

dotenv.config();

if (!process.env.PORT || !process.env.MONGODB_URI || !process.env.JWT_SECRET || !process.env.TOKEN_AUTH_IDENTITY) {
    console.warn('Some environment variables are missing. Ensure .env.local or .env file is properly configured.');
}

export const MONGODB_URI = process.env.MONGODB_URI;
export const MONGODB_DB = process.env.MONGODB_DB || 'picdb';
export const JWT_SECRET = process.env.JWT_SECRET;
export const TOKEN_AUTH_IDENTITY = process.env.TOKEN_AUTH_IDENTITY; // server-only, do not prefix with NEXT_PUBLIC_
export const ADMIN_EMAIL = process.env.ADMIN_EMAIL;
export const AUTH_SECRET = process.env.AUTH_SECRET;
export const GOOGLE_CLIENT_ID = process.env.GOOGLE_CLIENT_ID;
export const GOOGLE_CLIENT_SECRET = process.env.GOOGLE_CLIENT_SECRET;
export const GITHUB_CLIENT_ID = process.env.GITHUB_CLIENT_ID;
export const GITHUB_CLIENT_SECRET = process.env.GITHUB_CLIENT_SECRET;
export const ZOHO_CLIENT_ID = process.env.ZOHO_CLIENT_ID;
export const ZOHO_CLIENT_SECRET = process.env.ZOHO_CLIENT_SECRET;
export const TURNSTILE_SITE_KEY = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY || "";
export const TURNSTILE_SECRET_KEY = process.env.TURNSTILE_SECRET_KEY || "";
export const TURNSTILE_TICKET_SECRET = process.env.TURNSTILE_TICKET_SECRET || JWT_SECRET || "dev-ticket-secret";
// export const NODE_ENV = process.env.NODE_ENV || 'development',
