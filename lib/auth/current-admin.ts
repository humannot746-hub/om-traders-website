import { createClient } from "@/lib/supabase/server";

export type CurrentAdmin = {
  id: string;
  email: string;
  fullName: string;
  roleName: string | null;
  status: boolean;
};

export type AdminSession =
  | { state: "unauthenticated" }
  | { state: "no-profile"; email: string }
  | { state: "ok"; admin: CurrentAdmin };

// Distinguishes "no login session" from "logged in but no admin profile row"
// so callers can show a clear message instead of redirect-looping between
// the login page (which bounces authenticated users to the dashboard) and
// the dashboard (which would otherwise bounce back to login).
export async function getAdminSession(): Promise<AdminSession> {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) return { state: "unauthenticated" };

  const { data: profile } = await supabase
    .from("users")
    .select("id, email, full_name, status, roles(name)")
    .eq("id", user.id)
    .single();

  if (!profile) return { state: "no-profile", email: user.email ?? "" };

  const role = Array.isArray(profile.roles) ? profile.roles[0] : profile.roles;

  return {
    state: "ok",
    admin: {
      id: profile.id,
      email: profile.email,
      fullName: profile.full_name,
      roleName: role?.name ?? null,
      status: profile.status,
    },
  };
}

export async function getCurrentAdmin(): Promise<CurrentAdmin | null> {
  const session = await getAdminSession();
  return session.state === "ok" ? session.admin : null;
}

export async function hasPermission(permissionName: string): Promise<boolean> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("has_permission", {
    perm_name: permissionName,
  });
  if (error) return false;
  return Boolean(data);
}

export async function getMyPermissions(): Promise<Set<string>> {
  const supabase = await createClient();
  const { data, error } = await supabase.rpc("get_my_permissions");
  if (error || !data) return new Set();
  return new Set(data.map((row) => row.permission_name));
}
