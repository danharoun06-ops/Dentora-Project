"use client";

// داشبورد الأدمن (/admin): الأرقام والرسم من GET /admin/stats، والتابات من AdminTabs
import { useState } from "react";
import { Users, UserCheck, DollarSign, Activity } from "lucide-react";
import { useSettings } from "../../context/SettingsContext";
import { useApi } from "../../hooks/useApi";
import { asList } from "../../api/client";
import { getStats } from "../../api/admin";
import { fmtNumber, fmtMoney, fmtPercent } from "../../utils/format";
import { card } from "../../components/patient/ui";
import { Skeleton, ErrorBox, Empty, Tabs } from "../../components/admin/ui";
import { UsersTab, VerificationTab, SubscriptionsTab, AuditTab } from "../../components/admin/AdminTabs";

export default function AdminDashboard() {
    const { t, lang } = useSettings();
    const locale = lang === "ar" ? "ar-EG" : "en-US";
    const [tab, setTab] = useState("users");

    const { data, loading, error, reload } = useApi(getStats, []);

    // كروت الأرقام (change اختياري: لو السيرفر مرجّعوش مبيظهرش)
    const cards = data
        ? [
            { icon: Users, label: "statUsers", value: fmtNumber(data.users?.total, locale), change: data.users?.change },
            { icon: UserCheck, label: "statDentists", value: fmtNumber(data.dentists?.total, locale), change: data.dentists?.change },
            { icon: DollarSign, label: "statMrr", value: fmtMoney(data.mrr?.amount), change: data.mrr?.change },
            { icon: Activity, label: "statAiScans", value: fmtNumber(data.aiScans?.total, locale), change: data.aiScans?.change },
        ]
        : [];

    const signups = asList(data?.signups);
    const max = Math.max(1, ...signups.map((s) => s.count));

    const tabs = [
        { id: "users", label: t("tabUsers") },
        { id: "verification", label: t("tabVerification") },
        { id: "subscriptions", label: t("tabSubscriptions") },
        { id: "audit", label: t("tabAudit") },
    ];

    return (
        <>
            {/* ===== الأرقام ===== */}
            {error ? (
                <ErrorBox error={error} onRetry={reload} />
            ) : (
                <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
                    {loading
                        ? [0, 1, 2, 3].map((i) => (
                            <div key={i} className={`${card} flex items-center gap-4 p-6`}>
                                <Skeleton className="h-14 w-14" />
                                <div className="space-y-2">
                                    <Skeleton className="h-4 w-16" />
                                    <Skeleton className="h-8 w-24" />
                                </div>
                            </div>
                        ))
                        : cards.map(({ icon: Icon, label, value, change }) => (
                            <div key={label} className={`${card} flex items-center gap-4 p-6`}>
                                <div className="grid h-14 w-14 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
                                    <Icon size={26} />
                                </div>
                                <div>
                                    <p className="text-slate-500 dark:text-slate-400">{t(label)}</p>
                                    <p className="text-3xl font-extrabold text-slate-900 dark:text-white">{value}</p>
                                    {typeof change === "number" && (
                                        <p className="text-sm font-semibold text-primary">{fmtPercent(change)}</p>
                                    )}
                                </div>
                            </div>
                        ))}
                </div>
            )}

            <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_2fr]">
                {/* ===== رسم التسجيلات (آخر 7 أيام) ===== */}
                <section className={`${card} p-6`}>
                    <h2 className="mb-6 text-xl font-bold text-slate-900 dark:text-white">{t("signups7")}</h2>
                    {loading ? (
                        <Skeleton className="h-56 w-full" />
                    ) : signups.length === 0 ? (
                        <Empty text={t("noResults")} />
                    ) : (
                        <div className="flex h-56 items-end gap-3">
                            {signups.map((s) => (
                                <div
                                    key={s.date}
                                    title={`${s.date}: ${s.count}`}
                                    className="flex-1 rounded-t-xl bg-linear-to-b from-teal-400 to-primary"
                                    style={{ height: `${Math.max(4, (s.count / max) * 100)}%` }}
                                />
                            ))}
                        </div>
                    )}
                </section>

                {/* ===== التابات ===== */}
                <section className={`${card} p-6`}>
                    <div className="mb-5">
                        <Tabs tabs={tabs} value={tab} onChange={setTab} />
                    </div>
                    {tab === "users" && <UsersTab />}
                    {tab === "verification" && <VerificationTab />}
                    {tab === "subscriptions" && <SubscriptionsTab />}
                    {tab === "audit" && <AuditTab />}
                </section>
            </div>
        </>
    );
}