"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useAuth } from "@/components/auth/AuthProvider";
import { reviewSchema, type ReviewInput } from "@/lib/validators";
import { RatingStars } from "@/components/ui/RatingStars";
import { Textarea } from "@/components/ui/Textarea";
import { Button } from "@/components/ui/Button";

export function ReviewForm({ slug }: { slug: string }) {
  const { user } = useAuth();
  const router = useRouter();
  const [serverError, setServerError] = useState("");
  const [success, setSuccess] = useState(false);

  const {
    control,
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReviewInput>({
    resolver: zodResolver(reviewSchema),
    defaultValues: { rating: 5, comment: "" },
  });

  if (!user) {
    return (
      <p className="rounded-xl bg-slate-50 p-4 text-sm text-slate-600">
        <Link href="/login" className="font-semibold text-teal-700 hover:text-teal-800">
          Log in
        </Link>{" "}
        to leave a review for this tour.
      </p>
    );
  }

  const onSubmit = async (values: ReviewInput) => {
    setServerError("");
    const res = await fetch(`/api/tours/${slug}/reviews`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });
    const data = await res.json();
    if (!res.ok) {
      setServerError(data.error ?? "Something went wrong");
      return;
    }
    setSuccess(true);
    reset({ rating: 5, comment: "" });
    router.refresh();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-3 rounded-2xl border border-slate-200 p-4">
      <div>
        <span className="mb-1.5 block text-sm font-medium text-slate-700">Your rating</span>
        <Controller
          control={control}
          name="rating"
          render={({ field }) => (
            <RatingStars rating={field.value} interactive onChange={field.onChange} size={22} />
          )}
        />
      </div>
      <Textarea
        {...register("comment")}
        placeholder="Share your experience on this tour..."
        rows={3}
        error={errors.comment?.message}
      />
      {serverError && <p className="text-xs text-red-600">{serverError}</p>}
      {success && <p className="text-xs text-emerald-600">Thanks for your review!</p>}
      <Button type="submit" loading={isSubmitting} size="sm" className="self-start">
        Submit Review
      </Button>
    </form>
  );
}
