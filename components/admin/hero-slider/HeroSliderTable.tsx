"use client";

import Link from "next/link";
import { Pencil, Trash2 } from "lucide-react";
import { StatusBadge } from "@/components/admin/StatusBadge";
import { ConfirmDialog } from "@/components/admin/ConfirmDialog";
import {
  deleteHeroSlide,
  toggleHeroSlideStatus,
} from "@/app/admin/(dashboard)/hero-slider/actions";

export type HeroSlideRow = {
  id: string;
  title: string;
  display_order: number;
  status: boolean;
};

export function HeroSliderTable({ slides }: { slides: HeroSlideRow[] }) {
  return (
    <div className="overflow-x-auto rounded-card border border-border bg-white shadow-card">
      <table className="w-full text-left text-sm">
        <thead className="bg-background-secondary text-xs uppercase tracking-wide text-text-secondary">
          <tr>
            <th className="px-4 py-3">Title</th>
            <th className="px-4 py-3">Order</th>
            <th className="px-4 py-3">Status</th>
            <th className="px-4 py-3 text-right">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-border">
          {slides.length === 0 ? (
            <tr>
              <td colSpan={4} className="px-4 py-10 text-center text-text-secondary">
                No slides yet.
              </td>
            </tr>
          ) : (
            slides.map((slide) => (
              <tr key={slide.id}>
                <td className="px-4 py-3 font-medium text-text-primary">{slide.title}</td>
                <td className="px-4 py-3 text-text-secondary">{slide.display_order}</td>
                <td className="px-4 py-3">
                  <button
                    type="button"
                    onClick={() => toggleHeroSlideStatus(slide.id, !slide.status)}
                  >
                    <StatusBadge active={slide.status} />
                  </button>
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center justify-end gap-2">
                    <Link
                      href={`/admin/hero-slider/${slide.id}/edit`}
                      aria-label="Edit slide"
                      className="rounded-button p-2 text-text-secondary hover:bg-background-secondary hover:text-secondary"
                    >
                      <Pencil size={16} />
                    </Link>
                    <ConfirmDialog
                      title="Delete Slide"
                      description={`Delete "${slide.title}"? This can't be undone.`}
                      onConfirm={() => deleteHeroSlide(slide.id)}
                      trigger={
                        <button
                          type="button"
                          aria-label="Delete slide"
                          className="rounded-button p-2 text-text-secondary hover:bg-danger/10 hover:text-danger"
                        >
                          <Trash2 size={16} />
                        </button>
                      }
                    />
                  </div>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
