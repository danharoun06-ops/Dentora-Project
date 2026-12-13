"use client";

/**
 * app/patient/xray/page.jsx — تحليل الأشعة (/patient/xray و /dentist/xray).
 *
 * المستخدم يرفع صورة (سحب وإفلات أو Choose file) أو يضغط "Use sample X-ray".
 * بنتحقق من النوع (png / jpg / jpeg / dcm) والحجم (20MB) وبعدين نبعتها للتحليل.
 * التحليل من api/ai.js → analyzeXray()  (POST /xrays => [{ tooth, severity, note }])
 * NEXT_PUBLIC_REAL_AI=false = نتايج تجريبية | true = الـ AI الحقيقي.
 */

import { useRef, useState } from "react";
import { CloudUpload, FileText, Loader2 } from "lucide-react";
import { useSettings } from "../../../context/SettingsContext";
import { card, PageHeader } from "../../../components/patient/ui";
import XrayPreview from "../../../components/patient/XrayPreview";
import { analyzeXray } from "../../../api/ai";

const ALLOWED = ["png", "jpg", "jpeg", "dcm"];
const MAX_SIZE = 20 * 1024 * 1024; // 20MB

// نتايج تجريبية (key = مفتاح النص في i18n)
const FINDINGS = [
    { key: "findCaries", sev: "monitor" },
    { key: "findCheck", sev: "review" },
    { key: "findHealthy", sev: "clear" },
];

const SEV_STYLE = {
    monitor: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
    review: "bg-rose-100 text-rose-600 dark:bg-rose-500/15 dark:text-rose-300",
    clear: "bg-primary/10 text-primary",
};
const SEV_LABEL = { monitor: "sevMonitor", review: "sevReview", clear: "sevClear" };

export default function Xray() {
    const { t } = useSettings();
    const inputRef = useRef(null);
    const runRef = useRef(0); // رقم المحاولة الحالية (عشان نتجاهل نتيجة محاولة اتلغت)

    const [stage, setStage] = useState("idle"); // idle | analyzing | done
    const [file, setFile] = useState(null); // { name, size, url, sample, raw }
    const [results, setResults] = useState(FINDINGS);
    const [isDemo, setIsDemo] = useState(true);
    const [error, setError] = useState("");
    const [dragging, setDragging] = useState(false);

    const startAnalysis = async (info) => {
        const run = ++runRef.current;
        setFile(info);
        setError("");
        setStage("analyzing");
        try {
            const data = await analyzeXray(info.raw); // null = وضع تجريبي
            if (run !== runRef.current) return;
            setResults(data || FINDINGS);
            setIsDemo(!data);
            setStage("done");
        } catch {
            if (run !== runRef.current) return;
            setFile(null);
            setStage("idle");
            setError(t("err.generic"));
        }
    };

    const handleFile = (f) => {
        if (!f) return;
        const ext = f.name.split(".").pop().toLowerCase();
        if (!ALLOWED.includes(ext)) return setError(t("errType"));
        if (f.size > MAX_SIZE) return setError(t("errSize"));
        const isImage = f.type.startsWith("image/");
        startAnalysis({ name: f.name, size: f.size, url: isImage ? URL.createObjectURL(f) : null, sample: false, raw: f });
    };

    const useSample = () => {
        startAnalysis({ name: "sample-panoramic.png", size: 0, url: null, sample: true, raw: null });
    };

    const reset = () => {
        runRef.current++;
        if (file?.url) URL.revokeObjectURL(file.url);
        setFile(null);
        setStage("idle");
        setError("");
    };

    return (
        <>
            <PageHeader title={t("xrayTitle")} subtitle={t("xraySub")} />

            {stage === "idle" ? (
                /* ===== منطقة الرفع ===== */
                <div
                    onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
                    onDragLeave={() => setDragging(false)}
                    onDrop={(e) => { e.preventDefault(); setDragging(false); handleFile(e.dataTransfer.files?.[0]); }}
                    className={`${card} flex min-h-[420px] flex-col items-center justify-center border-2 border-dashed p-8 text-center transition ${dragging ? "border-primary bg-primary/5" : ""
                        }`}
                >
                    <div className="grid h-20 w-20 place-items-center rounded-3xl bg-primary/10 text-primary">
                        <CloudUpload size={36} />
                    </div>
                    <p className="mt-6 text-lg font-bold text-slate-900 dark:text-white">{t("dropHere")}</p>
                    <p className="mt-1 text-slate-500 dark:text-slate-400">{t("xrayFormats")}</p>

                    <input
                        ref={inputRef}
                        type="file"
                        accept=".png,.jpg,.jpeg,.dcm,image/*"
                        className="hidden"
                        onChange={(e) => { handleFile(e.target.files?.[0]); e.target.value = ""; }}
                    />
                    <button
                        type="button"
                        onClick={() => inputRef.current?.click()}
                        className="mt-6 h-14 rounded-2xl bg-primary px-8 font-bold text-white shadow-lg shadow-primary/30 hover:bg-primary-dark"
                    >
                        {t("chooseFile")}
                    </button>
                    <button type="button" onClick={useSample} className="mt-4 font-semibold text-primary">
                        {t("useSample")}
                    </button>

                    {error && <p className="mt-4 text-sm text-red-500">{error}</p>}
                </div>
            ) : (
                /* ===== المعاينة + النتايج ===== */
                <div className="grid gap-6 lg:grid-cols-2">
                    <section className={`${card} p-6`}>
                        <div className="overflow-hidden rounded-2xl bg-slate-900">
                            {file.sample ? (
                                <XrayPreview className="block h-auto w-full" />
                            ) : file.url ? (
                                // eslint-disable-next-line @next/next/no-img-element
                                <img src={file.url} alt={file.name} className="max-h-[420px] w-full object-contain" />
                            ) : (
                                <div className="grid h-64 place-items-center text-slate-300">
                                    <FileText size={48} />
                                </div>
                            )}
                        </div>
                        <p className="mt-4 truncate font-semibold text-slate-900 dark:text-white">{file.name}</p>
                        {file.size > 0 && (
                            <p className="text-sm text-slate-500 dark:text-slate-400">{(file.size / 1024 / 1024).toFixed(1)} MB</p>
                        )}
                    </section>

                    <section className={`${card} p-6`}>
                        {stage === "analyzing" ? (
                            <div className="flex h-full min-h-[200px] items-center justify-center gap-3 text-slate-600 dark:text-slate-300">
                                <Loader2 className="animate-spin text-primary" />
                                {t("analyzing")}
                            </div>
                        ) : (
                            <>
                                <h2 className="mb-5 text-xl font-bold text-slate-900 dark:text-white">{t("resultsTitle")}</h2>
                                <ul className="space-y-3">
                                    {results.map((f, i) => {
                                        const sev = f.severity || f.sev;
                                        return (
                                            <li key={f.key || i} className="flex items-center justify-between gap-3 rounded-2xl border border-slate-200/70 p-4 dark:border-white/10">
                                                <span className="text-slate-800 dark:text-slate-100">
                                                    {f.note ? `${f.tooth ? `#${f.tooth} — ` : ""}${f.note}` : t(f.key)}
                                                </span>
                                                <span className={`shrink-0 rounded-full px-3 py-1 text-sm font-semibold ${SEV_STYLE[sev] || SEV_STYLE.review}`}>
                                                    {t(SEV_LABEL[sev] || "sevReview")}
                                                </span>
                                            </li>
                                        );
                                    })}
                                </ul>
                                <p className="mt-4 text-sm text-slate-500 dark:text-slate-400">{t("resultsNote")}</p>
                                {isDemo && <p className="mt-1 text-sm text-amber-600 dark:text-amber-400">{t("demoResults")}</p>}
                                <button
                                    type="button"
                                    onClick={reset}
                                    className="mt-6 h-12 rounded-2xl border border-slate-200 px-6 font-bold text-slate-700 hover:bg-slate-50 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/5"
                                >
                                    {t("uploadAnother")}
                                </button>
                            </>
                        )}
                    </section>
                </div>
            )}
        </>
    );
}