
import { JWT_SECRET, TOKEN_AUTH_IDENTITY } from '@/config/env.config';
import jwt from 'jsonwebtoken';

var JWT_HIDDEN_SECRET = JWT_SECRET!;

export function generateToken(userId: string): string {
  return jwt.sign({ userId }, JWT_HIDDEN_SECRET, { expiresIn: '12h' });
}

export async function verifyToken(token: string): Promise<string | null> { 
  try {
      const decoded = jwt.verify(token, JWT_HIDDEN_SECRET) as jwt.JwtPayload & { userId?: string };
      return decoded.userId || null;
  } catch (error) {
      return null;
  }
}

// UI components


export interface EmailMethods {
  valid: boolean
  message?: string
  providers: string[]
  hasPassword: boolean
}

export async function getEmailMethods(email: string, which: number): Promise<EmailMethods> {
  try {
    // Replace with your actual API endpoint
    const response = await fetch("/api/auth/verify-email", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, which }),
    })

    const data = await response.json()
    return {
      valid: !!data.valid,
      message: data.message,
      providers: Array.isArray(data.providers) ? data.providers : [],
      hasPassword: !!data.hasPassword,
    }
  } catch (error) {
    console.log("Error verifying email:", error)
    return {
      valid: false,
      message: "An error occurred while verifying your email",
      providers: [],
      hasPassword: false,
    }
  }
}

export async function verifyEmail(email: string, which: number): Promise<boolean> {
  const data = await getEmailMethods(email, which)
  return data.valid
}

export async function signIn(email: string, password: string): Promise<any> {
  try {
    const response = await fetch("/api/auth/signin", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password }),
    })

    const data = await response.json()
    return data
  } catch (error) {
    console.log("Error signing in:", error)
    return { success: false, message: "Error signing in" }
  }
}

export async function signUp(email: string, password: string, name: string): Promise<any> {
  try {
    const response = await fetch("/api/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ email, password, name }),
    })

    const data = await response.json()
    return data
  } catch (error) {
    console.log("Error signing up:", error)
    throw error
  }
}
