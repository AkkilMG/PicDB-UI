export const OAUTH_PROVIDERS = ["google", "github", "zoho"] as const

export type OAuthProvider = (typeof OAUTH_PROVIDERS)[number]

const PROVIDER_LABELS: Record<OAuthProvider, string> = {
  google: "Google",
  github: "GitHub",
  zoho: "Zoho",
}

export function isOAuthProvider(value: unknown): value is OAuthProvider {
  return typeof value === "string" && (OAUTH_PROVIDERS as readonly string[]).includes(value)
}

export function normalizeEmail(email?: string | null): string {
  return typeof email === "string" ? email.trim().toLowerCase() : ""
}

export function providerLabel(provider: string): string {
  if (isOAuthProvider(provider)) return PROVIDER_LABELS[provider]
  return provider ? provider.charAt(0).toUpperCase() + provider.slice(1) : "provider"
}

export function providerListLabel(providers: string[]): string {
  const labels = providers.filter(Boolean).map(providerLabel)
  if (labels.length <= 1) return labels[0] ?? ""
  return `${labels.slice(0, -1).join(", ")} or ${labels[labels.length - 1]}`
}

export function providerHint(providers: string[]): string {
  const labels = providerListLabel(providers)
  return `This email is already registered with ${labels}. Please sign in with ${labels} instead.`
}
