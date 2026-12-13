"use client";

/**
 * app/dentist/page.jsx — داشبورد الدكتور "Clinic overview" (الرابط: /dentist).
 * فيه: أرقام العيادة + تابات (المرضى / المواعيد / مراجعة الأشعة).
 * البيانات من api/data.js → getClinicDashboard()  (GET /dentists/me/dashboard).
 * الضغط على مريض بيفتح سجلاته: /dentist/records?patientId=ID
 */

import { useEffect, useState } from "react";
import Link from "next/link";
import { Users, CalendarDays, ScanLine, FileText } from "lucide-react";
import { useSettings } from "../../context/SettingsContext";
import { card, PageHeader } from "../../components/patient/ui";
import { getClinicDashboard } from "../../api/data";

const SEV_STYLE = {
    monitor: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
    review: "bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300",
    clear: "bg-primary/10 text-primary",
};
const SEV_LABEL = { monitor: "sevMonitor", review: "sevReview", clear: "sevClear" };
const STATUS_LABEL = { active: "statusActive", inactive: "statusInactive", new: "statusNew" };
const GREY_BADGE = "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300";

const TABS = [
    { id: "patients", label: "Patients" },
    { id: "appointments", label: "Appointments" },
    { id: "xrays", label: "X-ray reviews" },
];

function Avatar({ name }) {
    return (
        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-full bg-linear-to-br from-teal-400 to-primary text-lg font-bold text-white">
            {(name || "?").replace(/^Dr\.\s*/, "").charAt(0).toUpperCase()}
        </div>
    );
}

function Row({ href, name, sub, badge, badgeCls }) {
    const inner = (
        <>
            <Avatar name={name} />
            <div className="min-w-0 flex-1">
                <p className="truncate text-lg font-bold text-slate-900 dark:text-white">{name}</p>
                <p className="truncate text-slate-500 dark:text-slate-400">{sub}</p>
            </div>
            <span className={`shrink-0 rounded-full px-4 py-1.5 text-sm font-semibold ${badgeCls}`}>{badge}</span>
        </>
    );
    const cls = "flex items-center gap-4 border-t border-slate-200/70 py-4 first:border-t-0 dark:border-white/10";
    return href ? (
        <Link href={href} className={`${cls} transition hover:opacity-80`}>
            {inner}
        </Link>
    ) : (
        <div className={cls}>{inner}</div>
    );
}

export default function ClinicDashboard() {
    const { t, lang } = useSettings();
    const locale = lang === "ar" ? "ar-EG" : "en-US";

    const [data, setData] = useState(null);
    const [error, setError] = useState(false);
    const [tab, setTab] = useState("patients");
    const [weekday, setWeekday] = useState("");

    useEffect(() => {
        getClinicDashboard().then(setData).catch(() => setError(true));
    }, []);

    // اليوم بنحسبه بعد التحميل (تفادي اختلاف السيرفر والمتصفح)
    useEffect(() => {
        setWeekday(new Date().toLocaleDateString(locale, { weekday: "long" }));
    }, [locale]);

    const s = data?.stats || {};
    const stats = [
        { icon: Users, label: "statPatients", value: s.patients },
        { icon: CalendarDays, label: "statToday", value: s.today },
        { icon: ScanLine, label: "statXraysReview", value: s.xraysToReview, sub: t("aiPreScreened") },
        { icon: FileText, label: "statReports", value: s.reports },
    ];

    const toRecords = (id) => (id ? `/dentist/records?patientId=${id}` : undefined);
    const label = (map, key) => (map[key] ? t(map[key]) : key || "");

    const lists = {
        patients: (data?.patients || []).map((p) => ({
            key: p.id, href: toRecords(p.id), name: p.name, sub: p.treatment,
            badge: label(STATUS_LABEL, p.status), cls: GREY_BADGE,
        })),
        appointments: (data?.appointments || []).map((a) => ({
            key: a.id, href: toRecords(a.patientId), name: a.patient, sub: a.reason,
            badge: a.when, cls: "bg-primary/10 text-primary",
        })),
        xrays: (data?.xrayReviews || []).map((x) => ({
            key: x.id, href: toRecords(x.patientId), name: x.patient, sub: `${x.finding} · ${x.date}`,
            badge: label(SEV_LABEL, x.severity), cls: SEV_STYLE[x.severity] || SEV_STYLE.review,
        })),
    };
    const rows = lists[tab];

    return (
        <>
            <PageHeader
                title={t("clinicOverview")}
                subtitle={[weekday, t("appointmentsToday").replace("{n}", s.today ?? 0)].filter(Boolean).join(" · ")}
            />

            {error && (
                <div className="mb-6 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400">
                    {t("err.generic")}
                </div>
            )}

            {/* الأرقام السريعة */}
            <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                {stats.map(({ icon: Icon, label: l, value, sub }) => (
                    <div key={l} className={`${card} flex items-center gap-4 p-6`}>
                        <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
                            <Icon size={26} />
                        </div>
                        <div>
                            <p className="text-slate-500 dark:text-slate-400">{t(l)}</p>
                            <p className="text-3xl font-extrabold text-slate-900 dark:text-white">{value ?? "—"}</p>
                            {sub && <p className="text-sm text-primary">{sub}</p>}
                        </div>
                    </div>
                ))}
            </div>

            {/* التابات + القوائم */}
            <section className={`${card} mt-6 p-6`}>
                <div role="tablist" className="mb-4 inline-flex max-w-full gap-1 overflow-x-auto rounded-2xl bg-slate-100 p-1.5 dark:bg-white/5">
                    {TABS.map((x) => {
                        const active = tab === x.id;
                        return (
                            <button
                                key={x.id}
                                type="button"
                                role="tab"
                                aria-selected={active}
                                onClick={() => setTab(x.id)}
                                className={`shrink-0 rounded-xl px-5 py-2.5 font-semibold transition ${active
                                    ? "bg-white text-slate-900 shadow-sm dark:bg-white/10 dark:text-white"
                                    : "text-slate-700 hover:bg-white/60 dark:text-slate-300 dark:hover:bg-white/5"
                                    }`}
                            >
                                {t(x.label)}
                            </button>
                        );
                    })}
                </div>

                {!data && !error ? (
                    <p className="py-6 text-slate-500 dark:text-slate-400">{t("loading")}</p>
                ) : rows.length === 0 ? (
                    <p className="py-6 text-slate-500 dark:text-slate-400">{t("noItems")}</p>
                ) : (
                    <div>
                        {rows.map((r) => (
                            <Row key={r.key} href={r.href} name={r.name} sub={r.sub} badge={r.badge} badgeCls={r.cls} />
                        ))}
                    </div>
                )}
            </section>
        </>
    );
}