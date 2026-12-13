"use client";

/**
 * app/patient/records/page.jsx — سجلات الأسنان (/patient/records و /dentist/records).
 * شبكة 32 سنّة (8 × 4). الضغط على سنّة بيعرض حالتها وتاريخها على الجنب.
 *   أصفر = متابعة، وردي = محتاج مراجعة، أبيض = سليم.
 * البيانات من api/data.js → getRecords()
 * الدكتور بيفتحها لمريض معيّن بالرابط: /dentist/records?patientId=ID
 */

import { useEffect, useState } from "react";
import { useSettings } from "../../../context/SettingsContext";
import { card, PageHeader } from "../../../components/patient/ui";
import { getRecords } from "../../../api/data";

const TEETH = Array.from({ length: 32 }, (_, i) => i + 1);

const TOOTH_STYLE = {
    monitor: "border-amber-300 bg-amber-50 text-amber-700 dark:border-amber-500/40 dark:bg-amber-500/10 dark:text-amber-300",
    review: "border-rose-200 bg-rose-50 text-rose-600 dark:border-rose-500/30 dark:bg-rose-500/10 dark:text-rose-300",
    healthy: "border-slate-200 bg-white text-slate-800 dark:border-white/10 dark:bg-white/5 dark:text-white",
};
const STATUS_TEXT = { monitor: "statusMonitor", review: "statusReview", healthy: "statusHealthy" };

export default function Records() {
    const { t } = useSettings();
    const [selected, setSelected] = useState(14);
    const [records, setRecords] = useState({ status: {}, history: {} });
    const [error, setError] = useState(false);

    useEffect(() => {
        const patientId = new URLSearchParams(window.location.search).get("patientId");
        getRecords(patientId).then(setRecords).catch(() => setError(true));
    }, []);

    const status = records.status?.[selected] || "healthy";
    const history = records.history?.[selected] || [];

    return (
        <>
            <PageHeader title={t("recordsTitle")} subtitle={t("recordsSub")} />

            {error && (
                <div className="mb-6 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400">
                    {t("err.generic")}
                </div>
            )}

            <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
                <section className={`${card} p-6`}>
                    <div className="grid grid-cols-4 gap-3 sm:grid-cols-8">
                        {TEETH.map((n) => {
                            const s = records.status?.[n] || "healthy";
                            return (
                                <button
                                    key={n}
                                    type="button"
                                    onClick={() => setSelected(n)}
                                    className={`grid aspect-[3/4] place-items-center rounded-2xl border-[1.5px] font-bold transition hover:-translate-y-0.5 ${TOOTH_STYLE[s] || TOOTH_STYLE.healthy} ${selected === n ? "ring-4 ring-primary/25" : ""
                                        }`}
                                >
                                    {n}
                                </button>
                            );
                        })}
                    </div>
                </section>

                <section className={`${card} p-6`}>
                    <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                        {t("tooth")} #{selected}
                    </h2>
                    <p className="mt-2 text-slate-500 dark:text-slate-400">{t(STATUS_TEXT[status] || "statusHealthy")}</p>

                    {history.length === 0 ? (
                        <p className="mt-6 text-slate-500 dark:text-slate-400">{t("noHistory")}</p>
                    ) : (
                        <ol className="mt-6 space-y-5 border-s-2 border-primary/30 ps-4">
                            {history.map((h) => (
                                <li key={h.date + h.note}>
                                    <p className="text-sm font-bold text-primary">{h.date}</p>
                                    <p className="text-slate-800 dark:text-slate-100">{h.note}</p>
                                </li>
                            ))}
                        </ol>
                    )}
                </section>
            </div>
        </>
    );
}