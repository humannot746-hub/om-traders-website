import {
  LayoutDashboard,
  Package,
  FolderTree,
  Layers,
  Image,
  GalleryHorizontal,
  MessageSquareText,
  CircleQuestionMark,
  Search,
  Inbox,
  Settings,
  Users,
  ShieldCheck,
  Bell,
  History,
  CircleUser,
  type LucideIcon,
} from "lucide-react";

export type AdminNavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
  permission?: string;
};

export const adminNavItems: AdminNavItem[] = [
  { label: "Dashboard", href: "/admin/dashboard", icon: LayoutDashboard },
  { label: "Products", href: "/admin/products", icon: Package, permission: "products.read" },
  { label: "Categories", href: "/admin/categories", icon: FolderTree, permission: "categories.manage" },
  { label: "Sub Categories", href: "/admin/subcategories", icon: Layers, permission: "categories.manage" },
  { label: "Gallery", href: "/admin/gallery", icon: Image, permission: "gallery.read" },
  { label: "Hero Slider", href: "/admin/hero-slider", icon: GalleryHorizontal, permission: "hero.manage" },
  { label: "Testimonials", href: "/admin/testimonials", icon: MessageSquareText, permission: "testimonials.manage" },
  { label: "FAQ", href: "/admin/faqs", icon: CircleQuestionMark, permission: "faqs.manage" },
  { label: "SEO", href: "/admin/seo", icon: Search, permission: "settings.manage" },
  { label: "Enquiries", href: "/admin/enquiries", icon: Inbox, permission: "enquiries.read" },
  { label: "Website Settings", href: "/admin/settings", icon: Settings, permission: "settings.manage" },
  { label: "Users", href: "/admin/users", icon: Users, permission: "users.manage" },
  { label: "Roles", href: "/admin/roles", icon: ShieldCheck, permission: "roles.manage" },
  { label: "Notifications", href: "/admin/notifications", icon: Bell },
  { label: "Activity Logs", href: "/admin/activity-logs", icon: History },
  { label: "Profile", href: "/admin/profile", icon: CircleUser },
];
