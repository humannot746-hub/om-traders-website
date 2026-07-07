"use client";

import { Bell, Check, CheckCheck } from "lucide-react";
import {
  markNotificationRead,
  markAllNotificationsRead,
} from "@/app/admin/(dashboard)/notifications/actions";

export type NotificationRow = {
  id: string;
  type: string;
  title: string;
  message: string | null;
  is_read: boolean;
  created_at: string;
};

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-IN", {
    day: "2-digit",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export function NotificationsList({ notifications }: { notifications: NotificationRow[] }) {
  const unreadIds = notifications.filter((n) => !n.is_read).map((n) => n.id);

  return (
    <div className="rounded-card border border-border bg-white shadow-card">
      <div className="flex items-center justify-between border-b border-border p-4">
        <p className="text-sm text-text-secondary">
          {unreadIds.length} unread notification{unreadIds.length === 1 ? "" : "s"}
        </p>
        {unreadIds.length > 0 && (
          <button
            type="button"
            onClick={() => markAllNotificationsRead(unreadIds)}
            className="inline-flex items-center gap-2 text-sm font-medium text-secondary hover:underline"
          >
            <CheckCheck size={16} />
            Mark all as read
          </button>
        )}
      </div>

      <div className="divide-y divide-border">
        {notifications.length === 0 ? (
          <div className="flex flex-col items-center gap-2 py-16 text-text-secondary">
            <Bell size={28} />
            <p className="text-sm">No notifications yet.</p>
          </div>
        ) : (
          notifications.map((notification) => (
            <div
              key={notification.id}
              className={`flex items-start justify-between gap-4 px-6 py-4 ${
                notification.is_read ? "" : "bg-secondary/5"
              }`}
            >
              <div>
                <p className="text-sm font-medium text-text-primary">{notification.title}</p>
                {notification.message && (
                  <p className="mt-1 text-sm text-text-secondary">{notification.message}</p>
                )}
                <p className="mt-1 text-xs text-text-secondary">
                  {formatDate(notification.created_at)}
                </p>
              </div>
              {!notification.is_read && (
                <button
                  type="button"
                  aria-label="Mark as read"
                  onClick={() => markNotificationRead(notification.id)}
                  className="shrink-0 rounded-button p-2 text-text-secondary hover:bg-background-secondary hover:text-secondary"
                >
                  <Check size={16} />
                </button>
              )}
            </div>
          ))
        )}
      </div>
    </div>
  );
}
