"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle, Info } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { UserActionState } from "@/app/admin/(dashboard)/users/actions";

type RoleOption = { id: string; name: string };

type UserFormProps = {
  action: (state: UserActionState, formData: FormData) => Promise<UserActionState>;
  roles: RoleOption[];
  mode: "create" | "edit";
  defaultValues?: {
    id?: string;
    full_name: string;
    email: string;
    role_id: string | null;
    status: boolean;
  };
  submitLabel: string;
};

const initialState: UserActionState = { success: false, message: "" };

export function UserForm({ action, roles, mode, defaultValues, submitLabel }: UserFormProps) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(action, initialState);

  useEffect(() => {
    if (state.success) {
      router.push("/admin/users");
      router.refresh();
    }
  }, [state.success, router]);

  return (
    <form action={formAction} className="space-y-5">
      {state.message && !state.success && (
        <div className="rounded-input border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
          {state.message}
        </div>
      )}

      {mode === "create" && (
        <>
          <div className="flex gap-3 rounded-input border border-secondary/30 bg-secondary/5 px-4 py-3 text-sm text-text-secondary">
            <Info size={18} className="mt-0.5 shrink-0 text-secondary" />
            <p>
              First create the login in Supabase Dashboard → Authentication → Add User, then paste
              that user&apos;s ID here to grant them admin access.
            </p>
          </div>

          <div>
            <label htmlFor="id" className="mb-1.5 block text-sm font-medium text-text-primary">
              Auth User ID
            </label>
            <input
              id="id"
              name="id"
              type="text"
              placeholder="00000000-0000-0000-0000-000000000000"
              className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
            />
            {state.errors?.id && (
              <p className="mt-1.5 text-xs text-danger">{state.errors.id[0]}</p>
            )}
          </div>

          <div>
            <label htmlFor="email" className="mb-1.5 block text-sm font-medium text-text-primary">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              placeholder="Must match the email used in Supabase Auth"
              className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
            />
            {state.errors?.email && (
              <p className="mt-1.5 text-xs text-danger">{state.errors.email[0]}</p>
            )}
          </div>
        </>
      )}

      <div>
        <label htmlFor="full_name" className="mb-1.5 block text-sm font-medium text-text-primary">
          Full Name
        </label>
        <input
          id="full_name"
          name="full_name"
          type="text"
          defaultValue={defaultValues?.full_name}
          className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
        />
        {state.errors?.full_name && (
          <p className="mt-1.5 text-xs text-danger">{state.errors.full_name[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="role_id" className="mb-1.5 block text-sm font-medium text-text-primary">
          Role
        </label>
        <select
          id="role_id"
          name="role_id"
          defaultValue={defaultValues?.role_id ?? ""}
          className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
        >
          <option value="" disabled>
            Select a role
          </option>
          {roles.map((role) => (
            <option key={role.id} value={role.id}>
              {role.name}
            </option>
          ))}
        </select>
        {state.errors?.role_id && (
          <p className="mt-1.5 text-xs text-danger">{state.errors.role_id[0]}</p>
        )}
      </div>

      <label className="flex items-center gap-2 text-sm text-text-primary">
        <input
          type="checkbox"
          name="status"
          defaultChecked={defaultValues?.status ?? true}
          className="rounded border-border"
        />
        Active (can log in to the admin panel)
      </label>

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={isPending}>
          {isPending && <LoaderCircle size={16} className="animate-spin" />}
          {submitLabel}
        </Button>
        <Button type="button" variant="secondary" onClick={() => router.push("/admin/users")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
