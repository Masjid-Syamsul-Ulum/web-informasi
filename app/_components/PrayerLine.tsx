"use client";

import { useSyncExternalStore } from "react";
import { prayerTimes } from "@/content/prayer-times";

const NAMES = ["Subuh", "Dzuhur", "Ashar", "Maghrib", "Isya"];
const DAY = 24 * 60;

const subscribe = (onChange: () => void) => {
  const timer = setInterval(onChange, 10_000);
  return () => clearInterval(timer);
};
const currentMinute = () => Math.floor(Date.now() / 60_000);

function scheduleAt(minute: number) {
  // WIB tetap UTC+7, jadi cukup digeser tanpa pustaka zona waktu
  const wib = new Date((minute + 7 * 60) * 60_000);
  const month = prayerTimes[wib.getUTCMonth()];
  const times = month[Math.min(wib.getUTCDate(), month.length) - 1].split(" ");
  const minutes = times.map((time) => Number(time.slice(0, 2)) * 60 + Number(time.slice(3)));
  const now = wib.getUTCHours() * 60 + wib.getUTCMinutes();

  const upcoming = minutes.findIndex((m) => m > now);
  const next = upcoming === -1 ? 0 : upcoming;
  const previous = (next + 4) % 5;
  const sincePrevious = (now - minutes[previous] + DAY) % DAY;
  const remaining = (minutes[next] - now + DAY) % DAY;

  return {
    times,
    next,
    remaining,
    isFriday: wib.getUTCDay() === 5,
    // Posisi matahari di garis: tiap waktu sholat berjarak 20%, Subuh berikutnya di ujung kanan
    position: (previous + sincePrevious / (sincePrevious + remaining)) * 20,
  };
}

const countdown = (minutes: number) => {
  const hours = Math.floor(minutes / 60);
  return [hours && `${hours} jam`, `${minutes % 60} menit`].filter(Boolean).join(" ");
};

export function PrayerLine() {
  const minute = useSyncExternalStore(subscribe, currentMinute, () => null);
  const schedule = minute === null ? null : scheduleAt(minute);

  return (
    <div role="group" aria-label="Jadwal sholat hari ini" className="hero-settle">
      <div className="h-px bg-white/20">
        {schedule && (
          <div aria-hidden className="sun-trail relative h-full bg-linear-to-r from-gold-400/0 to-gold-400" style={{ width: `${schedule.position}%` }}>
            <span className="sun absolute top-1/2 right-0 size-2.5 translate-x-1/2 -translate-y-1/2 rounded-full" />
          </div>
        )}
      </div>
      <ol className="grid grid-cols-5 pt-4 sm:pb-5">
        {NAMES.map((name, i) => {
          const isNext = schedule?.next === i;
          return (
            <li key={name} aria-current={isNext || undefined} className={`relative transition-colors duration-500 ${isNext ? "text-gold-400" : "text-white/70"}`}>
              <span className="block text-xs sm:text-sm">{i === 1 && schedule?.isFriday ? "Jumat" : name}</span>
              <span
                className={`mt-0.5 block text-lg leading-tight tracking-tight tabular-nums sm:text-2xl ${isNext ? "font-extrabold" : "font-light text-white"} ${schedule ? "" : "invisible"}`}
              >
                {schedule?.times[i].replace(":", ".") ?? "00.00"}
              </span>
              {isNext && <span className="absolute top-full mt-0.5 text-xs whitespace-nowrap text-gold-400/90 max-sm:hidden">{countdown(schedule.remaining)} lagi</span>}
            </li>
          );
        })}
      </ol>
    </div>
  );
}
