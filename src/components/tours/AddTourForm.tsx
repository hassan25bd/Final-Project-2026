"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/Input";
import { Textarea } from "@/components/ui/Textarea";
import { Select } from "@/components/ui/Select";
import { Button } from "@/components/ui/Button";
import { TOUR_CATEGORIES } from "@/lib/constants";

interface AddTourFormValues {
  title: string;
  shortDescription: string;
  fullDescription: string;
  category: string;
  location: string;
  price: string;
  startDate: string;
  durationDays: string;
  durationNights: string;
  maxGroupSize: string;
  imageUrl: string;
  highlights: string;
  included: string;
  excluded: string;
}

const toList = (value: string) =>
  value
    .split(",")
    .map((v) => v.trim())
    .filter(Boolean);

export function AddTourForm() {
  const router = useRouter();
  const [serverError, setServerError] = useState("");

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<AddTourFormValues>({
    defaultValues: {
      title: "",
      shortDescription: "",
      fullDescription: "",
      category: TOUR_CATEGORIES[0],
      location: "",
      price: "",
      startDate: "",
      durationDays: "5",
      durationNights: "4",
      maxGroupSize: "12",
      imageUrl: "",
      highlights: "",
      included: "",
      excluded: "",
    },
  });

  const onSubmit = async (values: AddTourFormValues) => {
    setServerError("");
    const payload = {
      title: values.title,
      shortDescription: values.shortDescription,
      fullDescription: values.fullDescription,
      category: values.category,
      location: values.location,
      price: Number(values.price),
      startDate: values.startDate,
      durationDays: Number(values.durationDays),
      durationNights: Number(values.durationNights),
      maxGroupSize: Number(values.maxGroupSize),
      images: values.imageUrl ? [values.imageUrl] : [],
      highlights: toList(values.highlights),
      included: toList(values.included),
      excluded: toList(values.excluded),
      itinerary: [],
    };

    const res = await fetch("/api/tours", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json();
    if (!res.ok) {
      setServerError(data.error ?? "Something went wrong");
      return;
    }
    router.push(`/tours/${data.tour.slug}`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-6">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Title"
          placeholder="e.g. Bali Adventure Escape"
          error={errors.title?.message}
          {...register("title", { required: "Title is required", minLength: { value: 4, message: "Title is too short" } })}
        />
        <Select label="Category" {...register("category", { required: true })}>
          {TOUR_CATEGORIES.map((c) => (
            <option key={c} value={c}>
              {c}
            </option>
          ))}
        </Select>
      </div>

      <Input
        label="Short description"
        placeholder="One or two sentences shown on tour cards"
        error={errors.shortDescription?.message}
        {...register("shortDescription", {
          required: "Short description is required",
          minLength: { value: 10, message: "Add a bit more detail" },
          maxLength: { value: 180, message: "Keep it under 180 characters" },
        })}
      />

      <Textarea
        label="Full description"
        rows={5}
        placeholder="Describe the full experience travelers can expect..."
        error={errors.fullDescription?.message}
        {...register("fullDescription", {
          required: "Full description is required",
          minLength: { value: 40, message: "Add a bit more detail" },
        })}
      />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Location"
          placeholder="e.g. Ubud, Bali"
          error={errors.location?.message}
          {...register("location", { required: "Location is required" })}
        />
        <Input
          label="Price per person (USD)"
          type="number"
          min={1}
          error={errors.price?.message}
          {...register("price", { required: "Price is required", min: { value: 1, message: "Price must be positive" } })}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <Input
          label="Start date"
          type="date"
          error={errors.startDate?.message}
          {...register("startDate", { required: "Start date is required" })}
        />
        <Input
          label="Duration (days)"
          type="number"
          min={1}
          error={errors.durationDays?.message}
          {...register("durationDays", { required: true })}
        />
        <Input
          label="Duration (nights)"
          type="number"
          min={0}
          error={errors.durationNights?.message}
          {...register("durationNights", { required: true })}
        />
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input
          label="Max group size"
          type="number"
          min={1}
          error={errors.maxGroupSize?.message}
          {...register("maxGroupSize", { required: true })}
        />
        <Input
          label="Cover image URL (optional)"
          placeholder="https://images.unsplash.com/..."
          {...register("imageUrl")}
        />
      </div>

      <Input label="Highlights (comma separated, optional)" placeholder="Sunset cruise, Guided hike, Local cuisine" {...register("highlights")} />

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <Input label="Included (comma separated, optional)" placeholder="Hotel stay, Breakfast, Airport transfer" {...register("included")} />
        <Input label="Excluded (comma separated, optional)" placeholder="Flights, Travel insurance" {...register("excluded")} />
      </div>

      {serverError && <p className="text-sm text-red-600">{serverError}</p>}

      <Button type="submit" loading={isSubmitting} className="self-start">
        Submit Tour
      </Button>
    </form>
  );
}
