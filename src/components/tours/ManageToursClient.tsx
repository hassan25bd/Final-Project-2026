"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Eye, Trash2, PlusCircle } from "lucide-react";
import { LinkButton } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { CategoryChart } from "@/components/tours/CategoryChart";
import { useAuth } from "@/components/auth/AuthProvider";
import type { Tour } from "@/types";

export function ManageToursClient() {
  const { user } = useAuth();
  const [tours, setTours] = useState<Tour[] | null>(null);
  const [deletingSlug, setDeletingSlug] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/tours/mine")
      .then((res) => res.json())
      .then((data) => setTours(data.tours ?? []));
  }, []);

  const handleDelete = async (slug: string) => {
    if (!confirm("Delete this tour? This action cannot be undone.")) return;
    setDeletingSlug(slug);
    const res = await fetch(`/api/tours/${slug}`, { method: "DELETE" });
    if (res.ok) {
      setTours((prev) => prev?.filter((t) => t.slug !== slug) ?? null);
    }
    setDeletingSlug(null);
  };

  if (!tours) {
    return <div className="h-64 animate-pulse rounded-2xl bg-slate-100" />;
  }

  return (
    <div className="flex flex-col gap-8">
      <CategoryChart tours={tours} />

      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
        {tours.length === 0 ? (
          <div className="flex flex-col items-center gap-3 py-16 text-center">
            <p className="text-sm font-medium text-slate-600">
              {user?.role === "admin" ? "No tours have been listed yet." : "You haven't listed any tours yet."}
            </p>
            <LinkButton href="/tours/add" size="sm">
              <PlusCircle size={15} /> Add Your First Tour
            </LinkButton>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[640px] text-left text-sm">
              <thead className="border-b border-slate-200 bg-slate-50 text-xs font-semibold uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3">Tour</th>
                  <th className="px-5 py-3">Category</th>
                  <th className="px-5 py-3">Price</th>
                  <th className="px-5 py-3">Rating</th>
                  <th className="px-5 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100">
                {tours.map((tour) => (
                  <tr key={tour._id}>
                    <td className="flex items-center gap-3 px-5 py-3">
                      <div className="relative size-12 shrink-0 overflow-hidden rounded-lg">
                        <Image src={tour.images[0]} alt={tour.title} fill className="object-cover" />
                      </div>
                      <div>
                        <Link href={`/tours/${tour.slug}`} className="font-medium text-slate-900 hover:text-teal-700">
                          {tour.title}
                        </Link>
                        <p className="text-xs text-slate-400">{tour.location}</p>
                      </div>
                    </td>
                    <td className="px-5 py-3">
                      <Badge tone="brand">{tour.category}</Badge>
                    </td>
                    <td className="px-5 py-3 font-medium text-slate-700">${tour.price}</td>
                    <td className="px-5 py-3 text-slate-600">
                      {tour.ratingAvg.toFixed(1)} ({tour.ratingCount})
                    </td>
                    <td className="px-5 py-3">
                      <div className="flex items-center justify-end gap-2">
                        <Link
                          href={`/tours/${tour.slug}`}
                          className="flex items-center gap-1 rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50"
                        >
                          <Eye size={13} /> View
                        </Link>
                        <button
                          onClick={() => handleDelete(tour.slug)}
                          disabled={deletingSlug === tour.slug}
                          className="flex items-center gap-1 rounded-lg border border-red-200 px-3 py-1.5 text-xs font-medium text-red-600 hover:bg-red-50 disabled:opacity-50"
                        >
                          <Trash2 size={13} /> Delete
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
