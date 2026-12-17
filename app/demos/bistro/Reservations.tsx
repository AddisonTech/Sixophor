"use client";
import { useEffect, useState } from "react";

export default function Reservations() {
  const [day, setDay] = useState("");
  const [time, setTime] = useState("");
  const [party, setParty] = useState("2");
  const [confirmed, setConfirmed] = useState(false);
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    const update = () => setNow(new Date());
    const first = setTimeout(update, 0);
    const timer = setInterval(update, 30000);
    return () => {
      clearTimeout(first);
      clearInterval(timer);
    };
  }, []);
  const today = now
    ? new Date(now.getTime() - now.getTimezoneOffset() * 60000)
        .toISOString()
        .slice(0, 10)
    : "";
  const minutes = now ? now.getHours() * 60 + now.getMinutes() : 0;
  const weekday = new Date(day + "T12:00:00").getDay();
  const start = weekday === 0 ? 10 : 17;
  const count = weekday === 1 ? 0 : weekday === 5 || weekday === 6 ? 10 : 8;
  const slots = Array.from({ length: count }, (_, i) => start * 60 + i * 30)
    .filter((t) => day > today || (day === today && t > minutes))
    .map(
      (t) =>
        (Math.floor(t / 60) % 12 || 12) +
        (t % 60 ? ":30" : ":00") +
        (t >= 720 ? " pm" : " am"),
    );
  return (
    <section id="reserve" className="mx-auto max-w-5xl px-5 pt-16">
      <h2 className="text-4xl font-bold">Reserve a table</h2>
      <p className="my-3">
        Tuesday through Saturday evenings and Sunday brunch. Try the demo
        without making a real booking.
      </p>
      {confirmed ? (
        <div className="rounded-xl border p-6" role="status">
          Demo reservation for {party} on {day} at {time}. No booking was made.{" "}
          <button className="underline" onClick={() => setConfirmed(false)}>
            Change details
          </button>
        </div>
      ) : (
        <form
          className="mt-6 grid items-end gap-4 md:grid-cols-4"
          onSubmit={(e) => {
            e.preventDefault();
            if (slots.includes(time)) setConfirmed(true);
          }}
        >
          <label className="min-w-0">
            Date
            <input
              required
              type="date"
              className="mt-2 block w-full rounded border p-3"
              min={today}
              value={day}
              onChange={(e) => {
                setDay(e.target.value);
                setTime("");
              }}
            />
          </label>
          <label>
            Guests
            <select
              className="mt-2 block w-full rounded border p-3"
              value={party}
              onChange={(e) => setParty(e.target.value)}
            >
              {[1, 2, 3, 4, 5].map((n) => (
                <option key={n}>{n}</option>
              ))}
            </select>
          </label>
          <label>
            Time
            <select
              required
              value={time}
              disabled={!day || !slots.length}
              className="mt-2 block w-full rounded border p-3"
              onChange={(e) => setTime(e.target.value)}
            >
              <option value="">Choose time</option>
              {slots.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </label>
          <button
            disabled={!time || !slots.includes(time)}
            className="demo-action min-h-12 rounded-full px-4 disabled:opacity-60"
          >
            Reserve table
          </button>
          {day && !slots.length && (
            <p role="status" className="md:col-span-4">
              {weekday === 1 ? "Closed Mondays." : "No times left."} Please
              choose another date.
            </p>
          )}
        </form>
      )}
    </section>
  );
}
