import type { NextRequest } from "next/server";
import { headers as nextHeaders } from "next/headers";
import { createHash } from "node:crypto";

export interface GeoInfo {
  country?: string;
  region?: string;
  city?: string;
  timezone?: string;
  latitude?: number;
  longitude?: number;
  source: string;
  confidence: "high" | "medium" | "low";
  conflicts?: string[];
}

export interface DeviceInfo {
  browser: string;
  os: string;
  type: "mobile" | "tablet" | "desktop" | "bot" | "unknown";
  label: string;
  userAgentHash: string;
}

export interface RequestMeta {
  ip: string;
  device: DeviceInfo;
  geo: GeoInfo;
  capturedAt: Date;
}

type HeaderReader = { get(name: string): string | null | undefined };

function read(headers: HeaderReader, name: string): string {
  return (headers.get(name) || "").trim();
}

function normalizeIp(value: string): string {
  let ip = value.split(",")[0]?.trim() || "";
  if (!ip) return "";
  if (ip.startsWith("::ffff:")) ip = ip.slice(7);
  if (ip.startsWith("[") && ip.includes("]")) {
    ip = ip.slice(1, ip.indexOf("]"));
  } else if (ip.includes(":") && ip.split(":").length > 2) {
    ip = ip.split("%")[0];
  }
  return ip;
}

function isValidIp(ip: string): boolean {
  if (!ip) return false;
  return /^(\d{1,3}\.){3}\d{1,3}$/.test(ip) || /^[0-9a-fA-F:]+$/.test(ip);
}

export function extractClientIp(headers: HeaderReader): string {
  const candidates = [
    read(headers, "cf-connecting-ip"),
    read(headers, "x-vercel-forwarded-for"),
    read(headers, "x-real-ip"),
    read(headers, "x-forwarded-for"),
    read(headers, "x-client-ip"),
  ];

  for (const candidate of candidates) {
    const ip = normalizeIp(candidate);
    if (isValidIp(ip)) return ip;
  }

  return "unknown";
}

export function parseDevice(userAgent: string): DeviceInfo {
  const ua = userAgent || "";
  const lower = ua.toLowerCase();

  let browser = "Unknown";
  if (lower.includes("edg/")) browser = "Edge";
  else if (lower.includes("opr/") || lower.includes("opera")) browser = "Opera";
  else if (lower.includes("chrome/") || lower.includes("crios/")) browser = "Chrome";
  else if (lower.includes("firefox/") || lower.includes("fxios/")) browser = "Firefox";
  else if (lower.includes("safari/")) browser = "Safari";
  else if (lower.includes("curl/") || lower.includes("wget/")) browser = "CLI";

  let os = "Unknown";
  if (lower.includes("windows")) os = "Windows";
  else if (lower.includes("android")) os = "Android";
  else if (lower.includes("iphone") || lower.includes("ipad") || lower.includes("ios")) os = "iOS";
  else if (lower.includes("mac os") || lower.includes("macintosh")) os = "macOS";
  else if (lower.includes("linux")) os = "Linux";

  let type: DeviceInfo["type"] = "desktop";
  if (/bot|crawler|spider|slurp|bingpreview|facebookexternalhit/i.test(ua)) type = "bot";
  else if (/ipad|tablet/i.test(ua)) type = "tablet";
  else if (/mobile|android|iphone|ipod/i.test(ua)) type = "mobile";
  else if (!ua) type = "unknown";

  const label = [browser, os, type].filter((part) => part && part !== "Unknown").join(" · ") || "Unknown device";

  return {
    browser,
    os,
    type,
    label,
    userAgentHash: createHash("sha256").update(ua).digest("hex").slice(0, 32),
  };
}

function numberOrUndefined(value: string): number | undefined {
  if (!value) return undefined;
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : undefined;
}

function edgeGeo(headers: HeaderReader): GeoInfo | null {
  const vercelCountry = read(headers, "x-vercel-ip-country");
  const vercelRegion = read(headers, "x-vercel-ip-country-region");
  const vercelCity = read(headers, "x-vercel-ip-city");
  const vercelTimezone = read(headers, "x-vercel-ip-timezone");
  const vercelLat = read(headers, "x-vercel-ip-latitude");
  const vercelLon = read(headers, "x-vercel-ip-longitude");

  const cfCountry = read(headers, "cf-ipcountry");
  const cfRegion = read(headers, "cf-region");
  const cfCity = read(headers, "cf-ipcity");
  const cfTimezone = read(headers, "cf-timezone");
  const cfLat = read(headers, "cf-iplatitude");
  const cfLon = read(headers, "cf-iplongitude");

  const country = vercelCountry || cfCountry;
  const region = vercelRegion || cfRegion;
  const city = vercelCity || cfCity;
  const timezone = vercelTimezone || cfTimezone;
  const latitude = numberOrUndefined(vercelLat) ?? numberOrUndefined(cfLat);
  const longitude = numberOrUndefined(vercelLon) ?? numberOrUndefined(cfLon);

  if (!country && !region && !city && !timezone && latitude === undefined && longitude === undefined) {
    return null;
  }

  const conflicts: string[] = [];
  if (vercelCountry && cfCountry && vercelCountry.toUpperCase() !== cfCountry.toUpperCase()) {
    conflicts.push(`country:${vercelCountry}/${cfCountry}`);
  }
  if (vercelRegion && cfRegion && vercelRegion.toLowerCase() !== cfRegion.toLowerCase()) {
    conflicts.push("region");
  }

  return {
    country: country || undefined,
    region: region || undefined,
    city: city || undefined,
    timezone: timezone || undefined,
    latitude,
    longitude,
    source: vercelCountry ? "vercel-edge" : "cloudflare-edge",
    confidence: conflicts.length ? "medium" : "high",
    conflicts: conflicts.length ? conflicts : undefined,
  };
}

async function externalGeo(ip: string): Promise<GeoInfo | null> {
  const endpoint = process.env.IP_GEOLOCATION_API_URL;
  const apiKey = process.env.IP_GEOLOCATION_API_KEY;
  if (!endpoint || !ip || ip === "unknown") return null;

  try {
    const url = new URL(endpoint);
    const isIpInfo = url.hostname.includes("ipinfo.io");

    if (isIpInfo) {
      // ipinfo.io format: /lite/{ip}?token={key}
      url.pathname = url.pathname.replace(/\/$/, "") + `/${ip}`;
      if (apiKey) url.searchParams.set("token", apiKey);
    } else {
      // Generic format: ?ip={ip}&key={key}
      url.searchParams.set("ip", ip);
      if (apiKey) url.searchParams.set("key", apiKey);
    }

    const response = await fetch(url.toString(), {
      cache: "no-store",
      signal: AbortSignal.timeout(2500),
    });
    if (!response.ok) return null;

    const data = await response.json();
    const country = data.country_code || data.country || data.countryCode;
    const region = data.region || data.region_name || data.regionName;
    const city = data.city || data.city_name;
    const timezone = data.timezone || data.time_zone;
    const latitude = typeof data.latitude === "number" ? data.latitude : numberOrUndefined(String(data.lat ?? ""));
    const longitude = typeof data.longitude === "number" ? data.longitude : numberOrUndefined(String(data.lon ?? ""));

    if (!country && !region && !city && !timezone && latitude === undefined && longitude === undefined) {
      return null;
    }

    return {
      country: typeof country === "string" ? country : undefined,
      region: typeof region === "string" ? region : undefined,
      city: typeof city === "string" ? city : undefined,
      timezone: typeof timezone === "string" ? timezone : undefined,
      latitude,
      longitude,
      source: "external-provider",
      confidence: "medium",
    };
  } catch {
    return null;
  }
}

export async function resolveGeo(headers: HeaderReader, ip: string): Promise<GeoInfo> {
  const edge = edgeGeo(headers);
  const external = edge ? null : await externalGeo(ip);

  if (edge && external) {
    const conflicts = [...(edge.conflicts || [])];
    if (edge.country && external.country && edge.country.toUpperCase() !== external.country.toUpperCase()) {
      conflicts.push("external-country");
    }
    return {
      ...edge,
      confidence: conflicts.length ? "medium" : "high",
      conflicts: conflicts.length ? conflicts : undefined,
    };
  }

  if (edge) return edge;
  if (external) return external;

  return {
    country: undefined,
    region: undefined,
    city: undefined,
    timezone: undefined,
    source: "none",
    confidence: "low",
  };
}

export async function getRequestMeta(request?: NextRequest): Promise<RequestMeta> {
  const headerStore = request ? request.headers : await nextHeaders();
  const ip = extractClientIp(headerStore);
  const device = parseDevice(read(headerStore, "user-agent"));
  const geo = await resolveGeo(headerStore, ip);

  return {
    ip,
    device,
    geo,
    capturedAt: new Date(),
  };
}
