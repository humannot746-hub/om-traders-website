"use client";

import { useActionState, useEffect, useRef } from "react";
import { LoaderCircle, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { createRole, type RoleActionState } from "@/app/admin/(dashboard)/roles/actions";

const initialState: RoleActionState = { success: false, message: "" };

export function AddRoleForm() {
  const [state, formAction, isPending] = useActionState(createRole, initialState);
  const formRef = useRef<HTMLFormElement>(null);

  useEffect(() => {
    if (state.success) {
      formRef.current?.reset();
    }
  }, [state.success]);

  return (
    <form ref={formRef} action={formAction} className="flex flex-wrap items-end gap-3">
      <div>
        <label htmlFor="name" className="mb-1.5 block text-sm font-medium text-text-primary">
          New Role Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          placeholder="e.g. Warehouse Manager"
          className="rounded-input border border-border px-4 py-2.5 text-sm outline-none focus:border-secondary"
        />
        {state.errors?.name && <p className="mt-1 text-xs text-danger">{state.errors.name[0]}</p>}
      </div>
      <div>
        <label htmlFor="description" className="mb-1.5 block text-sm font-medium text-text-primary">
          Description (Optional)
        </label>
        <input
          id="description"
          name="description"
          type="text"
          className="rounded-input border border-border px-4 py-2.5 text-sm outline-none focus:border-secondary"
        />
      </div>
      <Button type="submit" disabled={isPending}>
        {isPending ? <LoaderCircle size={16} className="animate-spin" /> : <Plus size={16} />}
        Add Role
      </Button>
    </form>
  );
}
