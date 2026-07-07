import type { Metadata } from "next";
import Link from "next/link";
import { Package, FolderTree, Image, Inbox, Plus, Upload, History } from "lucide-react";
import { StatCard } from "@/components/admin/StatCard";
import { getDashboardStats, getRecentEnquiries, getRecentActivity } from "@/lib/admin/dashboard";

export const metadata: Metadata = {
  title: "Dashboard | Om Traders Admin",
};

const quickActions = [
  { label: "Add Product", href: "/admin/products/new", icon: Plus },
  { label: "Upload Gallery", href: "/admin/gallery/new", icon: Upload },
  { label: "Create Category", href: "/admin/categories/new", icon: FolderTree },
  { label: "Update Hero Banner", href: "/admin/hero-slider/new", icon: Image },
];

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default async function AdminDashboardPage() {
  const [stats, recentEnquiries, recentActivity] = await Promise.all([
    getDashboardStats(),
    getRecentEnquiries(),
    getRecentActivity(),
  ]);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-page-heading font-heading font-bold text-text-primary">Dashboard</h1>
        <p className="mt-1 text-sm text-text-secondary">
          Overview of your showroom&apos;s products, gallery and customer enquiries.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-5">
        <StatCard label="Total Products" value={stats.totalProducts} icon={Package} />
        <StatCard label="Total Categories" value={stats.totalCategories} icon={FolderTree} />
        <StatCard label="Gallery Images" value={stats.totalGalleryImages} icon={Image} />
        <StatCard label="Total Enquiries" value={stats.totalEnquiries} icon={Inbox} />
        <StatCard label="Today's Enquiries" value={stats.todaysEnquiries} icon={Inbox} />
      </div>

      <div>
        <h2 className="text-card-heading font-heading font-bold text-text-primary">
          Quick Actions
        </h2>
        <div className="mt-4 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {quickActions.map((action) => (
            <Link
              key={action.href}
              href={action.href}
              className="flex flex-col items-center gap-2 rounded-card border border-border bg-white p-6 text-center shadow-card transition-shadow hover:shadow-hero"
            >
              <action.icon size={22} className="text-secondary" />
              <span className="text-sm font-medium text-text-primary">{action.label}</span>
            </Link>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <div className="rounded-card border border-border bg-white p-6 shadow-card">
          <h2 className="text-card-heading font-heading font-bold text-text-primary">
            Recent Enquiries
          </h2>
          {recentEnquiries.length === 0 ? (
            <p className="mt-4 text-sm text-text-secondary">No enquiries yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-border">
              {recentEnquiries.map((enquiry) => (
                <li key={enquiry.id} className="flex items-center justify-between py-3">
                  <div>
                    <p className="text-sm font-medium text-text-primary">
                      {enquiry.customer_name}
                    </p>
                    <p className="text-xs text-text-secondary">{enquiry.mobile}</p>
                  </div>
                  <div className="text-right">
                    <span className="rounded-full bg-background-secondary px-3 py-1 text-xs font-medium text-text-secondary">
                      {enquiry.status}
                    </span>
                    <p className="mt-1 text-xs text-text-secondary">
                      {formatDate(enquiry.created_at)}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          )}
          <Link
            href="/admin/enquiries"
            className="mt-4 inline-block text-sm font-medium text-secondary hover:underline"
          >
            View all enquiries
          </Link>
        </div>

        <div className="rounded-card border border-border bg-white p-6 shadow-card">
          <div className="flex items-center gap-2">
            <History size={18} className="text-secondary" />
            <h2 className="text-card-heading font-heading font-bold text-text-primary">
              Latest Activity
            </h2>
          </div>
          {recentActivity.length === 0 ? (
            <p className="mt-4 text-sm text-text-secondary">No activity recorded yet.</p>
          ) : (
            <ul className="mt-4 divide-y divide-border">
              {recentActivity.map((activity) => (
                <li key={activity.id} className="py-3">
                  <p className="text-sm text-text-primary">{activity.description}</p>
                  <p className="mt-1 text-xs text-text-secondary">
                    {formatDate(activity.created_at)}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
