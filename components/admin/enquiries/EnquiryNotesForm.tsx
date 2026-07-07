"use client";

import { useActionState } from "react";
import { LoaderCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { NotesActionState } from "@/app/admin/(dashboard)/enquiries/actions";

const initialState: NotesActionState = { success: false, message: "" };

export function EnquiryNotesForm({
  action,
  defaultNotes,
}: {
  action: (state: NotesActionState, formData: FormData) => Promise<NotesActionState>;
  defaultNotes: string | null;
}) {
  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-3">
      <textarea
        name="notes"
        rows={5}
        defaultValue={defaultNotes ?? ""}
        placeholder="Internal notes about this enquiry..."
        className="w-full resize-none rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
      />
      <div className="flex items-center gap-3">
        <Button type="submit" size="md" disabled={isPending}>
          {isPending && <LoaderCircle size={16} className="animate-spin" />}
          Save Notes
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
