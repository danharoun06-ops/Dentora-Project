"use client";

/**
 * app/patient/page.jsx — داشبورد المريض (الرابط: /patient).
 * البيانات من getDashboard() => GET /patients/me/dashboard
 */

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays, ClipboardList, ScanLine, FileText, ArrowRight, CalendarPlus } from "lucide-react";
import { useSettings } from "../../context/SettingsContext";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import { useApi } from "../../hooks/useApi";
import { card, PageHeader } from "../../components/patient/ui";
import XrayPreview from "../../components/patient/XrayPreview";
import { getDashboard } from "../../api/data";

export default function Dashboard() {
    const { t, lang } = useSettings();
    const user = useCurrentUser();
    const { data, loading, error, reload } = useApi(getDashboard, []);

    // التحية حسب الوقت (بنحسبها بعد التحميل عشان نتجنب اختلاف السيرفر والمتصفح)
    const [greetKey, setGreetKey] = useState("goodMorning");
    useEffect(() => {
        const h = new Date().getHours();
        setGreetKey(h < 12 ? "goodMorning" : h < 18 ? "goodAfternoon" : "goodEvening");
    }, []);

    const firstName = user.name.split(" ")[0];
    const ar = lang === "ar";

    if (loading) {
        return <p className="p-10 text-center text-slate-500">{ar ? "جاري التحميل..." : "Loading..."}</p>;
    }

    if (error) {
        return (
            <div className="p-10 text-center">
                <p className="text-rose-600">{ar ? "تعذّر تحميل البيانات" : "Couldn't load your data"}</p>
                <button type="button" onClick={reload} className="mt-3 font-bold text-primary">
                    {ar ? "حاول تاني" : "Retry"}
                </button>
            </div>
        );
    }

    const data_stats = data?.stats ?? {};
    const upcoming = data?.upcoming ?? [];
    const pending = data_stats.xraysPending ?? 0;

    const stats = [
        { icon: CalendarDays, label: "statNextVisit", value: data_stats.nextVisit || "—" },
        { icon: ClipboardList, label: "statRecords", value: data_stats.records ?? 0 },
        {
            icon: ScanLine,
            label: "statXrays",
            value: data_stats.xrays ?? 0,
            sub: t("awaitingReview").replace("{n}", pending),
        },
        { icon: FileText, label: "statReports", value: data_stats.reports ?? 0 },
    ];

    return (
        <>
            <PageHeader
                title={firstName ? `${t(greetKey)}, ${firstName}` : t(greetKey)}
                subtitle={t("dashSub").replace("{n}", upcoming.length)}
                action={
                    <Link
                        href="/patient/book"
                        className="flex h-14 items-center gap-3 rounded-2xl bg-primary px-6 font-bold text-white shadow-lg shadow-primary/30 transition hover:bg-primary-dark"
                    >
                        <CalendarPlus size={20} />
                        {t("bookAppointment")}
                    </Link>
                }
            />

            {/* الأرقام السريعة */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map(({ icon: Icon, label, value, sub }) => (
                    <div key={label} className={`${card} flex items-center gap-4 p-6`}>
                        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
                            <Icon size={26} />
                        </div>
                        <div>
                            <p className="text-slate-500 dark:text-slate-400">{t(label)}</p>
                            <p className="text-3xl font-extrabold text-slate-900 dark:text-white">{value}</p>
                            {sub && <p className="text-sm text-slate-500 dark:text-slate-400">{sub}</p>}
                        </div>
                    </div>
                ))}
            </div>

            <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
                {/* المواعيد القادمة */}
                <section className={`${card} p-6`}>
                    <h2 className="mb-5 text-xl font-bold text-slate-900 dark:text-white">{t("upcoming")}</h2>
                    <div className="space-y-3">
                        {upcoming.length === 0 && (
                            <p className="text-slate-500">{ar ? "مفيش مواعيد قادمة" : "No upcoming appointments"}</p>
                        )}
                        {upcoming.map((a) => (
                            <div
                                key={a.id}
                                className="flex items-center gap-4 rounded-2xl border border-slate-200/70 p-4 dark:border-white/10"
                            >
                                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-linear-to-br from-teal-400 to-primary text-lg font-bold text-white">
                                    {a.doctor.replace(/^Dr\.\s*/, "").charAt(0)}
                                </div>
                                <div className="min-w-0 flex-1">
                                    <p className="truncate font-bold text-slate-900 dark:text-white">{a.doctor}</p>
                                    <p className="truncate text-slate-500 dark:text-slate-400">{a.reason}</p>
                                </div>
                                <span
                                    className={`shrink-0 rounded-full px-3 py-1 text-sm font-semibold ${a.tone === "amber"
                                        ? "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300"
                                        : "bg-primary/10 text-primary"
                                        }`}
                                >
                                    {a.when}
                                </span>
                            </div>
                        ))}
                    </div>
                </section>

                {/* آخر أشعة */}
                <section className={`${card} p-6`}>
                    <div className="mb-4 flex items-center justify-between gap-3">
                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">{t("latestXray")}</h2>
                        {pending > 0 && (
                            <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                                {t("pendingReview")}
                            </span>
                        )}
                    </div>
                    <div className="overflow-hidden rounded-2xl">
                        <XrayPreview className="block h-auto w-full" />
                    </div>
                    <Link href="/patient/xray" className="mt-4 inline-flex items-center gap-2 font-semibold text-primary">
                        {t("openAnalysis")}
                        <ArrowRight size={18} className="rtl:rotate-180" />
                    </Link>
                </section>
            </div>
        </>
    );
}
