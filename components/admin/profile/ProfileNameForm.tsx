"use client";

import { useActionState } from "react";
import { LoaderCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { updateProfileName, type ProfileActionState } from "@/app/admin/(dashboard)/profile/actions";

const initialState: ProfileActionState = { success: false, message: "" };

export function ProfileNameForm({ fullName }: { fullName: string }) {
  const [state, formAction, isPending] = useActionState(updateProfileName, initialState);

  return (
    <form action={formAction} className="space-y-4">
      <div>
        <label htmlFor="full_name" className="mb-1.5 block text-sm font-medium text-text-primary">
          Full Name
        </label>
        <input
          id="full_name"
          name="full_name"
          type="text"
          defaultValue={fullName}
          className="w-full max-w-sm rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
        />
        {state.errors?.full_name && (
          <p className="mt-1.5 text-xs text-danger">{state.errors.full_name[0]}</p>
        )}
      </div>
      <div className="flex items-center gap-3">
        <Button type="submit" disabled={isPending}>
          {isPending && <LoaderCircle size={16} className="animate-spin" />}
          Save Name
        </Button>
        {state.success && (
          <span className="flex items-center gap-1 text-sm text-success">
            <Check size={16} />
            Saved
          </span>
        )}
      </div>
    </form>
  );
}
