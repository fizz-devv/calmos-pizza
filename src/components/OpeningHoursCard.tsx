"use client";

import { useEffect, useState } from "react";
import { Clock } from "lucide-react";
import { OPENING_HOURS } from "@/data/business";

function getParisNow(): { dayIndex: number; minutes: number } {
  const now = new Date();
  const formatter = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Paris",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hour12: false,
  });
  const parts = formatter.formatToParts(now);
  const weekdayStr = parts.find((p) => p.type === "weekday")?.value ?? "Mon";
  const hour = Number(parts.find((p) => p.type === "hour")?.value ?? 0);
  const minute = Number(parts.find((p) => p.type === "minute")?.value ?? 0);

  const weekdayMap: Record<string, number> = {
    Sun: 0,
    Mon: 1,
    Tue: 2,
    Wed: 3,
    Thu: 4,
    Fri: 5,
    Sat: 6,
  };

  return {
    dayIndex: weekdayMap[weekdayStr] ?? now.getDay(),
    minutes: hour * 60 + minute,
  };
}

function toMinutes(hhmm: string): number {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
}

export function OpeningHoursCard() {
  const [nowInfo, setNowInfo] = useState<{
    dayIndex: number;
    minutes: number;
  } | null>(null);

  useEffect(() => {
    setNowInfo(getParisNow());
  }, []);

  const todaySchedule =
    nowInfo !== null
      ? OPENING_HOURS.find((d) => d.dayIndex === nowInfo.dayIndex)
      : undefined;

  const isOpenNow =
    nowInfo !== null &&
    todaySchedule !== undefined &&
    !todaySchedule.closed &&
    todaySchedule.slots.some(
      (slot) =>
        nowInfo.minutes >= toMinutes(slot.open) &&
        nowInfo.minutes < toMinutes(slot.close)
    );

  return (
    <div className="rounded-3xl border border-crust-border bg-cream p-6 sm:p-8">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-crust-border pb-5">
        <div className="flex items-center gap-3">
          <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-basil-soft text-basil">
            <Clock className="h-5 w-5" aria-hidden="true" />
          </span>
          <div>
            <h2 className="font-display text-2xl font-semibold text-oven">
              Horaires d&apos;ouverture
            </h2>
            <p className="text-xs text-ash">Heure locale (Saint-Germain-d&apos;Esteuil)</p>
          </div>
        </div>

        {nowInfo !== null && (
          <span
            className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
              isOpenNow
                ? "bg-basil-soft text-basil"
                : "bg-wheat text-ash"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                isOpenNow ? "bg-basil" : "bg-ash/60"
              }`}
            />
            {isOpenNow ? "Ouvert actuellement" : "Actuellement fermé"}
          </span>
        )}
      </div>

      <dl className="mt-4 divide-y divide-crust-border/70">
        {OPENING_HOURS.map((day) => {
          const isToday = nowInfo !== null && day.dayIndex === nowInfo.dayIndex;
          return (
            <div
              key={day.label}
              className={`flex items-center justify-between gap-4 py-3.5 px-3 rounded-xl transition-colors ${
                isToday ? "bg-wheat/80" : ""
              }`}
            >
              <dt className="flex items-center gap-2 text-sm sm:text-base">
                <span
                  className={
                    isToday
                      ? "font-bold text-oven"
                      : "font-medium text-oven"
                  }
                >
                  {day.label}
                </span>
                {isToday && (
                  <span className="rounded-full bg-tomato px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wide text-cream">
                    Aujourd&apos;hui
                  </span>
                )}
              </dt>
              <dd className="text-right text-sm sm:text-base">
                {day.closed ? (
                  <span className="font-medium text-ash">Fermé</span>
                ) : (
                  <span className="flex flex-col sm:flex-row sm:items-center sm:gap-2 font-medium text-oven">
                    {day.slots.map((slot, idx) => (
                      <span key={slot.display} className="inline-flex items-center gap-2">
                        {idx > 0 && (
                          <span
                            className="hidden sm:inline text-crust-border"
                            aria-hidden="true"
                          >
                            ·
                          </span>
                        )}
                        <span>{slot.display}</span>
                      </span>
                    ))}
                  </span>
                )}
              </dd>
            </div>
          );
        })}
      </dl>
    </div>
  );
}
