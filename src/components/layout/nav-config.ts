import {
  Bell,
  ChartNoAxesColumnIncreasing,
  CloudUpload,
  Code2,
  Flag,
  FolderClosed,
  LayoutDashboard,
  MessageSquareHeart,
  Send,
  Settings,
  Star,
  Trash2,
  UserPlus,
  Users,
  type LucideIcon,
} from "lucide-react";

export type NavKey =
  | "dashboard"
  | "upload"
  | "folders"
  | "groupRoom"
  | "notifications"
  | "favorite"
  | "trash"
  | "report"
  | "testimonial"
  | "settings"
  | "analysis"
  | "reports"
  | "testimonials"
  | "developers"
  | "sendNotification"
  | "registerAdmin";

export interface NavItem {
  key: NavKey;
  href: string;
  icon: LucideIcon;
}

export const userSidebarNav: NavItem[] = [
  { key: "dashboard", href: "/dashboard", icon: LayoutDashboard },
  { key: "upload", href: "/upload", icon: CloudUpload },
  { key: "folders", href: "/dashboard/folder", icon: FolderClosed },
  { key: "groupRoom", href: "/dashboard/group-room", icon: Users },
  { key: "notifications", href: "/dashboard/notification", icon: Bell },
];

export const userQuickLinks: NavItem[] = [
  { key: "favorite", href: "/dashboard/favorite", icon: Star },
  { key: "trash", href: "/dashboard/trash", icon: Trash2 },
  { key: "report", href: "/dashboard/report", icon: Flag },
  { key: "testimonial", href: "/testimonials", icon: MessageSquareHeart },
  { key: "settings", href: "/dashboard/settings", icon: Settings },
];

export const adminSidebarNav: NavItem[] = [
  { key: "analysis", href: "/admin/analysis", icon: ChartNoAxesColumnIncreasing },
  { key: "reports", href: "/admin/reports", icon: Flag },
  { key: "testimonials", href: "/admin/testimonials", icon: MessageSquareHeart },
  { key: "developers", href: "/admin/developers", icon: Code2 },
  { key: "notifications", href: "/admin/notification", icon: Bell },
  { key: "sendNotification", href: "/admin/notification/new", icon: Send },
  { key: "registerAdmin", href: "/admin/signup", icon: UserPlus },
];

export const adminQuickLinks: NavItem[] = [
  { key: "reports", href: "/admin/reports", icon: Flag },
  { key: "testimonials", href: "/admin/testimonials", icon: MessageSquareHeart },
  { key: "settings", href: "/admin/settings", icon: Settings },
];

export function isNavActive(pathname: string, href: string): boolean {
  if (href === "/dashboard" || href === "/admin") return pathname === href;
  return pathname === href || pathname.startsWith(`${href}/`);
}
