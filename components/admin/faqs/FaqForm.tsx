"use client";

import { useActionState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { LoaderCircle } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { FaqActionState } from "@/app/admin/(dashboard)/faqs/actions";

type FaqFormProps = {
  action: (state: FaqActionState, formData: FormData) => Promise<FaqActionState>;
  defaultValues?: {
    question: string;
    answer: string;
    category: string | null;
    display_order: number;
    status: boolean;
  };
  submitLabel: string;
};

const initialState: FaqActionState = { success: false, message: "" };

export function FaqForm({ action, defaultValues, submitLabel }: FaqFormProps) {
  const router = useRouter();
  const [state, formAction, isPending] = useActionState(action, initialState);

  useEffect(() => {
    if (state.success) {
      router.push("/admin/faqs");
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

      <div>
        <label htmlFor="question" className="mb-1.5 block text-sm font-medium text-text-primary">
          Question
        </label>
        <input
          id="question"
          name="question"
          type="text"
          defaultValue={defaultValues?.question}
          className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
        />
        {state.errors?.question && (
          <p className="mt-1.5 text-xs text-danger">{state.errors.question[0]}</p>
        )}
      </div>

      <div>
        <label htmlFor="answer" className="mb-1.5 block text-sm font-medium text-text-primary">
          Answer
        </label>
        <textarea
          id="answer"
          name="answer"
          rows={4}
          defaultValue={defaultValues?.answer}
          className="w-full resize-none rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
        />
        {state.errors?.answer && (
          <p className="mt-1.5 text-xs text-danger">{state.errors.answer[0]}</p>
        )}
      </div>

      <div className="grid grid-cols-2 gap-4">
        <div>
          <label htmlFor="category" className="mb-1.5 block text-sm font-medium text-text-primary">
            Category
          </label>
          <input
            id="category"
            name="category"
            type="text"
            defaultValue={defaultValues?.category ?? ""}
            placeholder="e.g. Products"
            className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
          />
        </div>
        <div>
          <label
            htmlFor="display_order"
            className="mb-1.5 block text-sm font-medium text-text-primary"
          >
            Display Order
          </label>
          <input
            id="display_order"
            name="display_order"
            type="number"
            min={0}
            defaultValue={defaultValues?.display_order ?? 0}
            className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
          />
        </div>
      </div>

      <label className="flex items-center gap-2 text-sm text-text-primary">
        <input
          type="checkbox"
          name="status"
          defaultChecked={defaultValues?.status ?? true}
          className="rounded border-border"
        />
        Active (visible on the public website)
      </label>

      <div className="flex gap-3 pt-2">
        <Button type="submit" disabled={isPending}>
          {isPending && <LoaderCircle size={16} className="animate-spin" />}
          {submitLabel}
        </Button>
        <Button type="button" variant="secondary" onClick={() => router.push("/admin/faqs")}>
          Cancel
        </Button>
      </div>
    </form>
  );
}
