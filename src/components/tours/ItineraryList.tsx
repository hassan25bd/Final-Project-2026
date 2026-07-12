import type { ItineraryDay } from "@/types";

export function ItineraryList({ itinerary }: { itinerary: ItineraryDay[] }) {
  if (itinerary.length === 0) return null;

  return (
    <div className="flex flex-col gap-4">
      {itinerary.map((day) => (
        <div key={day.day} className="flex gap-4 rounded-2xl border border-slate-200 p-4">
          <span className="flex size-9 shrink-0 items-center justify-center rounded-full bg-teal-700 text-sm font-bold text-white">
            {day.day}
          </span>
          <div>
            <h4 className="text-sm font-semibold text-slate-900">{day.title}</h4>
            <p className="mt-1 text-sm text-slate-500">{day.description}</p>
          </div>
        </div>
      ))}
    </div>
  );
}
