"use client";

/**
 * app/patient/book/page.jsx — حجز موعد (الرابط: /patient/book).
 * الدكاترة:  GET /dentists
 * المواعيد:  GET /dentists/:id/slots?date=YYYY-MM-DD
 * التأكيد:   POST /appointments { dentistId, date, time }
 */

import { useEffect, useState } from "react";
import Link from "next/link";
import { Star, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { useSettings } from "../../../context/SettingsContext";
import { useApi } from "../../../hooks/useApi";
import { card, PageHeader } from "../../../components/patient/ui";
import { getDentists, getSlots, bookAppointment } from "../../../api/data";

// تاريخ بالتوقيت المحلي (toISOString ممكن يرجّع اليوم اللي قبله)
const toKey = (d) =>
  `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;

export default function Book() {
  const { t, lang } = useSettings();
  const ar = lang === "ar";
  const locale = ar ? "ar-EG" : "en-US";

  const [today, setToday] = useState(null);
  const [view, setView] = useState(null);
  const [dentistId, setDentistId] = useState(null);
  const [date, setDate] = useState(null);
  const [time, setTime] = useState("");
  const [booked, setBooked] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");

  const dentistsApi = useApi(getDentists, []);
  const dentists = dentistsApi.data ?? [];
  const dentist = dentists.find((d) => d.id === dentistId) ?? dentists[0];
  const dateKey = date ? toKey(date) : "";

  const slotsApi = useApi(
    () => (dentist && dateKey ? getSlots(dentist.id, dateKey) : Promise.resolve([])),
    [dentist?.id, dateKey]
  );
  const slots = slotsApi.loading ? [] : slotsApi.data ?? [];

  useEffect(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    setToday(d);
    setView({ year: d.getFullYear(), month: d.getMonth() });
  }, []);

  if (!today || !view) return null;

  // ===== حسابات التقويم =====
  const monthLabel = new Date(view.year, view.month, 1).toLocaleDateString(locale, {
    month: "long",
    year: "numeric",
  });
  const weekdays = Array.from({ length: 7 }, (_, i) =>
    new Date(2023, 0, 1 + i).toLocaleDateString(locale, { weekday: "narrow" })
  );
  const firstDow = new Date(view.year, view.month, 1).getDay();
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();
  const cells = [...Array(firstDow).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  const isCurrentMonth = view.year === today.getFullYear() && view.month === today.getMonth();
  const changeMonth = (delta) => {
    const d = new Date(view.year, view.month + delta, 1);
    setView({ year: d.getFullYear(), month: d.getMonth() });
  };

  const canConfirm = dentist && date && time && !saving;

  const confirm = async () => {
    if (!canConfirm) return;
    setSaving(true);
    setMessage("");
    try {
      await bookAppointment({ dentistId: dentist.id, date: dateKey, time });
      setBooked({ dentist, date, time });
    } catch (e) {
      if (e.status === 409) {
        setMessage(ar ? "الميعاد ده اتحجز، اختاري غيره" : "That time was just booked, pick another");
        setTime("");
        slotsApi.reload();
      } else {
        setMessage(ar ? "تعذّر الحجز، حاولي تاني" : "Booking failed, try again");
      }
    } finally {
      setSaving(false);
    }
  };

  // ===== شاشة النجاح =====
  if (booked) {
    return (
      <div className={`${card} mx-auto mt-10 max-w-xl p-10 text-center`}>
        <CheckCircle2 size={64} className="mx-auto text-primary" />
        <h1 className="mt-4 text-3xl font-extrabold text-slate-900 dark:text-white">{t("bookedTitle")}</h1>
        <p className="mt-3 text-lg text-slate-600 dark:text-slate-300">
          {booked.dentist.name} · {booked.date.toLocaleDateString(locale, { weekday: "long", day: "numeric", month: "long" })} · {booked.time}
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link href="/patient" className="rounded-2xl bg-primary px-6 py-3 font-bold text-white hover:bg-primary-dark">
            {t("backDashboard")}
          </Link>
          <button
            type="button"
            onClick={() => { setBooked(null); setDate(null); setTime(""); }}
            className="rounded-2xl border border-slate-200 px-6 py-3 font-bold text-slate-700 dark:border-white/10 dark:text-slate-200"
          >
            {t("bookAnother")}
          </button>
        </div>
      </div>
    );
  }

  return (
    <>
      <PageHeader title={t("bookTitle")} subtitle={t("bookSub")} />

      <div className="grid gap-6 xl:grid-cols-3">
        {/* 1) الدكاترة */}
        <div className="space-y-4">
          {dentistsApi.loading && <p className="text-slate-500">{ar ? "جاري التحميل..." : "Loading..."}</p>}
          {dentistsApi.error && (
            <button type="button" onClick={dentistsApi.reload} className="font-bold text-rose-600">
              {ar ? "تعذّر التحميل، اضغطي للمحاولة تاني" : "Couldn't load, tap to retry"}
            </button>
          )}
          {!dentistsApi.loading && !dentistsApi.error && dentists.length === 0 && (
            <p className="text-slate-500">{ar ? "مفيش دكاترة متاحين" : "No dentists available"}</p>
          )}
          {dentists.map((d) => {
            const selected = d.id === dentist?.id;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => { setDentistId(d.id); setTime(""); setMessage(""); }}
                className={`flex w-full items-center gap-4 rounded-2xl border-[1.5px] bg-white p-5 text-start shadow-sm transition dark:bg-white/5 ${selected
                    ? "border-primary ring-4 ring-primary/10"
                    : "border-slate-200/70 hover:border-primary/40 dark:border-white/10"
                  }`}
              >
                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-linear-to-br from-teal-400 to-primary text-lg font-bold text-white">
                  {d.name.replace(/^Dr\.\s*/, "").charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-bold text-slate-900 dark:text-white">{d.name}</p>
                  <p className="text-slate-500 dark:text-slate-400">{d.specialty}</p>
                </div>
                <div className="text-end">
                  <p className="flex items-center justify-end gap-1 font-bold text-slate-900 dark:text-white">
                    <Star size={16} className="fill-amber-400 text-amber-400" />
                    {d.rating ?? "—"}
                  </p>
                  <p className="text-slate-500 dark:text-slate-400">${d.price}</p>
                </div>
              </button>
            );
          })}
        </div>

        {/* 2) التقويم */}
        <section className={`${card} p-6`}>
          <div className="mb-5 flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900 dark:text-white">{monthLabel}</h2>
            <div className="flex gap-2 text-slate-500 dark:text-slate-400">
              <button type="button" disabled={isCurrentMonth} onClick={() => changeMonth(-1)}
                className="grid h-8 w-8 place-items-center rounded-lg hover:bg-slate-100 disabled:opacity-30 dark:hover:bg-white/10" aria-label="Previous month">
                <ChevronLeft size={18} className="rtl:rotate-180" />
              </button>
              <button type="button" onClick={() => changeMonth(1)}
                className="grid h-8 w-8 place-items-center rounded-lg hover:bg-slate-100 dark:hover:bg-white/10" aria-label="Next month">
                <ChevronRight size={18} className="rtl:rotate-180" />
              </button>
            </div>
          </div>

          <div className="grid grid-cols-7 gap-y-2 text-center">
            {weekdays.map((w, i) => (
              <span key={i} className="pb-2 text-sm text-slate-400">{w}</span>
            ))}
            {cells.map((day, i) => {
              if (!day) return <span key={`e${i}`} />;
              const cellDate = new Date(view.year, view.month, day);
              const disabled = cellDate < today || cellDate.getDay() === 0;
              const selected = date && date.getTime() === cellDate.getTime();
              return (
                <button
                  key={day}
                  type="button"
                  disabled={disabled}
                  onClick={() => { setDate(cellDate); setTime(""); setMessage(""); }}
                  className={`mx-auto grid h-11 w-11 place-items-center rounded-xl font-semibold transition ${selected
                      ? "bg-primary text-white shadow-lg shadow-primary/30"
                      : disabled
                        ? "text-slate-300 dark:text-slate-600"
                        : "text-slate-800 hover:bg-primary/10 dark:text-slate-100"
                    }`}
                >
                  {day}
                </button>
              );
            })}
          </div>
        </section>

        {/* 3) المواعيد المتاحة + التأكيد */}
        <section className={`${card} p-6`}>
          <h2 className="mb-5 text-xl font-bold text-slate-900 dark:text-white">{t("availableTimes")}</h2>

          {!date && <p className="text-slate-500">{ar ? "اختاري اليوم الأول" : "Pick a day first"}</p>}
          {date && slotsApi.loading && <p className="text-slate-500">{ar ? "جاري التحميل..." : "Loading..."}</p>}
          {date && slotsApi.error && (
            <button type="button" onClick={slotsApi.reload} className="font-bold text-rose-600">
              {ar ? "تعذّر التحميل، اضغطي للمحاولة تاني" : "Couldn't load, tap to retry"}
            </button>
          )}
          {date && !slotsApi.loading && !slotsApi.error && slots.length === 0 && (
            <p className="text-slate-500">{ar ? "مفيش مواعيد في اليوم ده" : "No times on this day"}</p>
          )}

          <div className="grid grid-cols-2 gap-3">
            {slots.map((s) => {
              const selected = time === s.time;
              return (
                <button
                  key={s.time}
                  type="button"
                  disabled={!s.available}
                  onClick={() => setTime(s.time)}
                  className={`h-14 rounded-2xl border-[1.5px] font-semibold transition ${selected
                      ? "border-primary bg-primary/10 text-primary"
                      : s.available
                        ? "border-slate-200 text-slate-800 hover:border-primary/50 dark:border-white/10 dark:text-slate-100"
                        : "border-slate-100 text-slate-300 line-through dark:border-white/5 dark:text-slate-600"
                    }`}
                >
                  {s.time}
                </button>
              );
            })}
          </div>

          {message && <p className="mt-4 text-rose-600">{message}</p>}

          <button
            type="button"
            disabled={!canConfirm}
            onClick={confirm}
            className="mt-6 h-14 w-full rounded-2xl bg-primary font-bold text-white shadow-lg shadow-primary/30 transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-50"
          >
            {t("confirmBooking")}
          </button>
        </section>
      </div>
    </>
  );
}
