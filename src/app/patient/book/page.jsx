"use client";

/**
 * app/patient/book/page.jsx — حجز موعد (الرابط: /patient/book).
 *
 * الخطوات: يختار دكتور -> يختار يوم من التقويم -> يختار ساعة -> Confirm booking.
 *  - الأيام الماضية وأيام الأحد مقفولة.
 *  - زرار التأكيد مقفول لحد ما الـ 3 اختيارات يتعملوا.
 *
 * TODO (باك إند):
 *   - الدكاترة:  GET /dentists
 *   - المواعيد المتاحة:  GET /dentists/:id/slots?date=YYYY-MM-DD
 *   - التأكيد: POST /appointments { dentistId, date, time }
 */

import { useEffect, useState } from "react";
import Link from "next/link";
import { Star, ChevronLeft, ChevronRight, CheckCircle2 } from "lucide-react";
import { useSettings } from "../../../context/SettingsContext";
import { card, PageHeader } from "../../../components/patient/ui";
import { DENTISTS, TIME_SLOTS } from "../../../data/mock";

export default function Book() {
  const { t, lang } = useSettings();
  const locale = lang === "ar" ? "ar-EG" : "en-US";

  const [today, setToday] = useState(null); // بنحسبه بعد التحميل (تفادي اختلاف السيرفر/المتصفح)
  const [view, setView] = useState(null); // الشهر المعروض { year, month }
  const [dentistId, setDentistId] = useState(DENTISTS[0].id);
  const [date, setDate] = useState(null);
  const [time, setTime] = useState("");
  const [booked, setBooked] = useState(null); // بعد التأكيد

  useEffect(() => {
    const d = new Date();
    d.setHours(0, 0, 0, 0);
    setToday(d);
    setView({ year: d.getFullYear(), month: d.getMonth() });
  }, []);

  if (!today || !view) return null;

  const dentist = DENTISTS.find((d) => d.id === dentistId);

  // ===== حسابات التقويم =====
  const monthLabel = new Date(view.year, view.month, 1).toLocaleDateString(locale, {
    month: "long",
    year: "numeric",
  });
  // أسماء الأيام (2023-01-01 كان يوم أحد)
  const weekdays = Array.from({ length: 7 }, (_, i) =>
    new Date(2023, 0, 1 + i).toLocaleDateString(locale, { weekday: "narrow" })
  );
  const firstDow = new Date(view.year, view.month, 1).getDay(); // أول يوم في الشهر (0 = أحد)
  const daysInMonth = new Date(view.year, view.month + 1, 0).getDate();
  const cells = [...Array(firstDow).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => i + 1)];

  const isCurrentMonth = view.year === today.getFullYear() && view.month === today.getMonth();
  const changeMonth = (delta) => {
    const d = new Date(view.year, view.month + delta, 1);
    setView({ year: d.getFullYear(), month: d.getMonth() });
  };

  const canConfirm = dentist && date && time;

  const confirm = () => {
    if (!canConfirm) return;
    // TODO: POST /appointments ثم اعرض النجاح
    setBooked({ dentist, date, time });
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
          {DENTISTS.map((d) => {
            const selected = d.id === dentistId;
            return (
              <button
                key={d.id}
                type="button"
                onClick={() => { setDentistId(d.id); setTime(""); }}
                className={`flex w-full items-center gap-4 rounded-2xl border-[1.5px] bg-white p-5 text-start shadow-sm transition dark:bg-white/5 ${
                  selected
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
                    {d.rating}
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
              const disabled = cellDate < today || cellDate.getDay() === 0; // ماضي أو أحد
              const selected = date && date.getTime() === cellDate.getTime();
              return (
                <button
                  key={day}
                  type="button"
                  disabled={disabled}
                  onClick={() => { setDate(cellDate); setTime(""); }}
                  className={`mx-auto grid h-11 w-11 place-items-center rounded-xl font-semibold transition ${
                    selected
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
          <div className="grid grid-cols-2 gap-3">
            {TIME_SLOTS.map((s) => {
              const selected = time === s.time;
              return (
                <button
                  key={s.time}
                  type="button"
                  disabled={!s.available}
                  onClick={() => setTime(s.time)}
                  className={`h-14 rounded-2xl border-[1.5px] font-semibold transition ${
                    selected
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
