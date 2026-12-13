"use client";

/**
 * app/patient/page.jsx — داشبورد المريض (الرابط: /patient).
 * فيه: تحية + أرقام سريعة + المواعيد القادمة + آخر أشعة.
 * البيانات من data/mock.js — TODO: استبدلها بـ GET /patients/me/dashboard.
 */

import { useEffect, useState } from "react";
import Link from "next/link";
import { CalendarDays, ClipboardList, ScanLine, FileText, ArrowRight, CalendarPlus } from "lucide-react";
import { useSettings } from "../../context/SettingsContext";
import { useCurrentUser } from "../../hooks/useCurrentUser";
import { card, PageHeader } from "../../components/patient/ui";
import XrayPreview from "../../components/patient/XrayPreview";
import { STATS, UPCOMING } from "../../data/mock";

export default function Dashboard() {
    const { t } = useSettings();
    const user = useCurrentUser();

    // التحية حسب الوقت (بنحسبها بعد التحميل عشان نتجنب اختلاف السيرفر والمتصفح)
    const [greetKey, setGreetKey] = useState("goodMorning");
    useEffect(() => {
        const h = new Date().getHours();
        setGreetKey(h < 12 ? "goodMorning" : h < 18 ? "goodAfternoon" : "goodEvening");
    }, []);

    const firstName = user.name.split(" ")[0];

    const stats = [
        { icon: CalendarDays, label: "statNextVisit", value: STATS.nextVisit },
        { icon: ClipboardList, label: "statRecords", value: STATS.records },
        {
            icon: ScanLine,
            label: "statXrays",
            value: STATS.xrays,
            sub: t("awaitingReview").replace("{n}", STATS.xraysPending),
        },
        { icon: FileText, label: "statReports", value: STATS.reports },
    ];

    return (
        <>
            <PageHeader
                title={firstName ? `${t(greetKey)}, ${firstName}` : t(greetKey)} subtitle={t("dashSub").replace("{n}", UPCOMING.length)}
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
                        {UPCOMING.map((a) => (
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
                        <span className="rounded-full bg-amber-100 px-3 py-1 text-sm font-semibold text-amber-700 dark:bg-amber-500/15 dark:text-amber-300">
                            {t("pendingReview")}
                        </span>
                    </div>
                    <div className="overflow-hidden rounded-2xl">
                        <XrayPreview className="block h-auto w-full" />
                    </div>
                    <Link
                        href="/patient/xray"
                        className="mt-4 inline-flex items-center gap-2 font-semibold text-primary"
                    >
                        {t("openAnalysis")}
                        <ArrowRight size={18} className="rtl:rotate-180" />
                    </Link>
                </section>
            </div>
        </>
    );
}
