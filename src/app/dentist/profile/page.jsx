"use client";

/**
 * app/dentist/profile/page.jsx — ملف الدكتور + الاشتراك (الرابط: /dentist/profile).
 * الباك اند:
 *   GET  /dentists/me            => { name, specialty, years, city, verified, plan, billing }
 *   POST /subscription           { plan, billing }  (ترقية/تغيير الخطة)
 *   GET  /subscription/portal    => { url }         (زرار Manage — صفحة الدفع/الإدارة)
 * الخطط والأسعار ثابتة هنا (PLANS). الخصم السنوي 20%.
 */

import { useEffect, useState } from "react";
import { ShieldCheck, Crown, Check } from "lucide-react";
import { useSettings } from "../../../context/SettingsContext";
import { card, PageHeader } from "../../../components/patient/ui";
import { getDentistProfile, changePlan, openBillingPortal } from "../../../api/data";

const YEARLY_DISCOUNT = 0.2;
const PLANS = [
    { id: "starter", name: "planStarter", price: 15, features: ["planStarterF1", "planStarterF2"] },
    { id: "professional", name: "planProfessional", price: 39, features: ["planProF1", "planProF2", "planProF3"] },
    { id: "clinic", name: "planClinic", price: 79, features: ["planClinicF1", "planClinicF2"] },
];

export default function DentistProfile() {
    const { t } = useSettings();
    const [profile, setProfile] = useState(null);
    const [billing, setBilling] = useState("monthly");
    const [busy, setBusy] = useState("");
    const [error, setError] = useState(false);

    useEffect(() => {
        getDentistProfile()
            .then((p) => {
                setProfile(p);
                setBilling(p.billing || "monthly");
            })
            .catch(() => setError(true));
    }, []);

    const choose = async (planId) => {
        setBusy(planId);
        setError(false);
        try {
            await changePlan({ plan: planId, billing });
            setProfile((p) => ({ ...p, plan: planId, billing }));
        } catch {
            setError(true);
        } finally {
            setBusy("");
        }
    };

    const manage = async () => {
        setBusy("manage");
        setError(false);
        try {
            const url = await openBillingPortal();
            if (url) window.location.href = url;
        } catch {
            setError(true);
        } finally {
            setBusy("");
        }
    };

    const errorBox = error && (
        <div className="mb-6 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400">
            {t("err.generic")}
        </div>
    );

    if (!profile) {
        return (
            <>
                <PageHeader title={t("dentistProfile")} />
                {errorBox || <p className="text-slate-500 dark:text-slate-400">{t("loading")}</p>}
            </>
        );
    }

    const subtitle = [profile.specialty, profile.years != null ? `${profile.years} ${t("yearsShort")}` : "", profile.city]
        .filter(Boolean)
        .join(" · ");

    return (
        <>
            <PageHeader title={t("dentistProfile")} />
            {errorBox}

            {/* بطاقة الدكتور */}
            <section className={`${card} flex flex-wrap items-center gap-6 p-6`}>
                <div className="grid h-28 w-28 shrink-0 place-items-center rounded-3xl bg-linear-to-br from-teal-400 to-primary text-5xl font-extrabold text-white">
                    {profile.name.replace(/^Dr\.\s*/, "").charAt(0).toUpperCase()}
                </div>
                <div className="min-w-0 flex-1">
                    <h2 className="text-2xl font-extrabold text-slate-900 dark:text-white">{profile.name}</h2>
                    <p className="mt-1 text-slate-500 dark:text-slate-400">{subtitle}</p>
                </div>
                {profile.verified && (
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-4 py-1.5 text-sm font-semibold text-primary">
                        <ShieldCheck size={16} />
                        {t("verified")}
                    </span>
                )}
            </section>

            {/* الاشتراك */}
            <div className="mb-5 mt-10 flex flex-wrap items-center justify-between gap-4">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">{t("subscription")}</h2>
                <div className="inline-flex gap-1 rounded-2xl bg-slate-100 p-1.5 dark:bg-white/5">
                    {["monthly", "yearly"].map((b) => (
                        <button
                            key={b}
                            type="button"
                            onClick={() => setBilling(b)}
                            className={`rounded-xl px-5 py-2 font-semibold transition ${billing === b
                                ? "bg-white text-slate-900 shadow-sm dark:bg-white/10 dark:text-white"
                                : "text-slate-600 dark:text-slate-300"
                                }`}
                        >
                            {t(b)}
                            {b === "yearly" && ` -${YEARLY_DISCOUNT * 100}%`}
                        </button>
                    ))}
                </div>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
                {PLANS.map((plan) => {
                    const current = profile.plan === plan.id;
                    const price = billing === "yearly" ? Math.round(plan.price * (1 - YEARLY_DISCOUNT)) : plan.price;
                    return (
                        <div
                            key={plan.id}
                            className={`${card} flex flex-col p-6 ${current ? "border-primary ring-4 ring-primary/10" : ""}`}
                        >
                            {current && (
                                <span className="mb-3 inline-flex w-fit items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
                                    <Crown size={14} />
                                    {t("currentPlan")}
                                </span>
                            )}
                            <h3 className="text-xl font-bold text-slate-900 dark:text-white">{t(plan.name)}</h3>
                            <p className="mt-3 text-slate-500 dark:text-slate-400">
                                <span className="text-4xl font-extrabold text-slate-900 dark:text-white">${price}</span>
                                {t("perMonth")}
                            </p>
                            {billing === "yearly" && <p className="text-sm text-slate-500 dark:text-slate-400">{t("billedYearly")}</p>}

                            <ul className="mt-5 flex-1 space-y-3">
                                {plan.features.map((f) => (
                                    <li key={f} className="flex items-center gap-2 text-slate-700 dark:text-slate-200">
                                        <Check size={18} className="shrink-0 text-primary" />
                                        {t(f)}
                                    </li>
                                ))}
                            </ul>

                            <button
                                type="button"
                                disabled={!!busy}
                                onClick={() => (current ? manage() : choose(plan.id))}
                                className={`mt-6 h-14 w-full rounded-2xl font-bold transition disabled:cursor-not-allowed disabled:opacity-60 ${current
                                    ? "border border-slate-200 text-slate-800 hover:bg-slate-50 dark:border-white/10 dark:text-white dark:hover:bg-white/5"
                                    : "bg-primary text-white shadow-lg shadow-primary/30 hover:bg-primary-dark"
                                    }`}
                            >
                                {current ? t("manage") : t("upgrade")}
                            </button>
                        </div>
                    );
                })}
            </div>
        </>
    );
}