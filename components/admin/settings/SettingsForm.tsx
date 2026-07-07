"use client";

import { useActionState } from "react";
import { LoaderCircle, Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import type { SettingsActionState } from "@/app/admin/(dashboard)/settings/actions";

type SettingsRow = {
  company_name: string;
  phone: string | null;
  whatsapp_number: string | null;
  email: string | null;
  address: string | null;
  google_map_url: string | null;
  instagram_url: string | null;
  facebook_url: string | null;
  youtube_url: string | null;
  meta_title: string | null;
  meta_description: string | null;
  footer_content: string | null;
  copyright_text: string | null;
};

const initialState: SettingsActionState = { success: false, message: "" };

function Field({
  label,
  name,
  defaultValue,
  errors,
  textarea,
  type = "text",
}: {
  label: string;
  name: string;
  defaultValue: string | null;
  errors?: string[];
  textarea?: boolean;
  type?: string;
}) {
  return (
    <div>
      <label htmlFor={name} className="mb-1.5 block text-sm font-medium text-text-primary">
        {label}
      </label>
      {textarea ? (
        <textarea
          id={name}
          name={name}
          rows={3}
          defaultValue={defaultValue ?? ""}
          className="w-full resize-none rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
        />
      ) : (
        <input
          id={name}
          name={name}
          type={type}
          defaultValue={defaultValue ?? ""}
          className="w-full rounded-input border border-border px-4 py-3 text-sm outline-none focus:border-secondary"
        />
      )}
      {errors && <p className="mt-1.5 text-xs text-danger">{errors[0]}</p>}
    </div>
  );
}

export function SettingsForm({
  action,
  settings,
}: {
  action: (state: SettingsActionState, formData: FormData) => Promise<SettingsActionState>;
  settings: SettingsRow;
}) {
  const [state, formAction, isPending] = useActionState(action, initialState);

  return (
    <form action={formAction} className="space-y-8">
      {state.message && !state.success && (
        <div className="rounded-input border border-danger/30 bg-danger/5 px-4 py-3 text-sm text-danger">
          {state.message}
        </div>
      )}

      <section className="space-y-5 rounded-card border border-border bg-white p-6 shadow-card">
        <h2 className="text-card-heading font-heading font-bold text-text-primary">
          Company Details
        </h2>
        <Field
          label="Company Name"
          name="company_name"
          defaultValue={settings.company_name}
          errors={state.errors?.company_name}
        />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
          <Field label="Phone" name="phone" defaultValue={settings.phone} />
          <Field label="WhatsApp Number" name="whatsapp_number" defaultValue={settings.whatsapp_number} />
        </div>
        <Field label="Email" name="email" type="email" defaultValue={settings.email} errors={state.errors?.email} />
        <Field label="Address" name="address" defaultValue={settings.address} textarea />
      </section>

      <section className="space-y-5 rounded-card border border-border bg-white p-6 shadow-card">
        <h2 className="text-card-heading font-heading font-bold text-text-primary">
          Map & Social Links
        </h2>
        <Field label="Google Map URL" name="google_map_url" defaultValue={settings.google_map_url} errors={state.errors?.google_map_url} />
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-3">
          <Field label="Instagram URL" name="instagram_url" defaultValue={settings.instagram_url} errors={state.errors?.instagram_url} />
          <Field label="Facebook URL" name="facebook_url" defaultValue={settings.facebook_url} errors={state.errors?.facebook_url} />
          <Field label="YouTube URL" name="youtube_url" defaultValue={settings.youtube_url} errors={state.errors?.youtube_url} />
        </div>
      </section>

      <section className="space-y-5 rounded-card border border-border bg-white p-6 shadow-card">
        <h2 className="text-card-heading font-heading font-bold text-text-primary">
          SEO Defaults
        </h2>
        <Field label="Default Meta Title" name="meta_title" defaultValue={settings.meta_title} errors={state.errors?.meta_title} />
        <Field label="Default Meta Description" name="meta_description" defaultValue={settings.meta_description} textarea errors={state.errors?.meta_description} />
      </section>

      <section className="space-y-5 rounded-card border border-border bg-white p-6 shadow-card">
        <h2 className="text-card-heading font-heading font-bold text-text-primary">Footer</h2>
        <Field label="Footer Content" name="footer_content" defaultValue={settings.footer_content} textarea />
        <Field label="Copyright Text" name="copyright_text" defaultValue={settings.copyright_text} />
      </section>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={isPending}>
          {isPending && <LoaderCircle size={16} className="animate-spin" />}
          Save Settings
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
