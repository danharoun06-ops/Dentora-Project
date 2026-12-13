"use client";

// محتوى التابات الأربعة في داشبورد الأدمن. كل تاب بيجيب بياناته من الباك إند لما يتفتح.
import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { useSettings } from "../../context/SettingsContext";
import { useApi } from "../../hooks/useApi";
import { asList, idOf } from "../../api/client";
import { getUsers, getVerifications, reviewVerification, getSubscriptions, getAuditLog } from "../../api/admin";
import { fmtDate } from "../../utils/format";
import { Skeleton, ErrorBox, Empty, Avatar } from "./ui";

const chip = "rounded-full px-3 py-1 text-sm font-semibold";
const rowCls = "flex items-center gap-4 border-b border-slate-200/70 py-4 last:border-b-0 dark:border-white/10";

// صفوف تحميل وهمية
function LoadingRows() {
    return (
        <div className="space-y-4 pt-2">
            {[0, 1, 2, 3].map((i) => (
                <div key={i} className="flex items-center gap-4">
                    <Skeleton className="h-14 w-14 rounded-full" />
                    <Skeleton className="h-5 w-48" />
                </div>
            ))}
        </div>
    );
}

/* ================= Users ================= */
export function UsersTab() {
    const { t } = useSettings();
    const [q, setQ] = useState("");
    const [debounced, setDebounced] = useState("");

    // ما نبعتش طلب مع كل حرف: نستنى 300ms بعد آخر حرف
    useEffect(() => {
        const id = setTimeout(() => setDebounced(q), 300);
        return () => clearTimeout(id);
    }, [q]);

    const { data, loading, error, reload } = useApi(() => getUsers(debounced), [debounced]);
    const users = asList(data);

    return (
        <div>
            <div className="relative mb-4 max-w-xs">
                <Search size={18} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-slate-400" />
                <input
                    value={q}
                    onChange={(e) => setQ(e.target.value)}
                    placeholder={t("searchPlaceholder")}
                    aria-label={t("searchPlaceholder")}
                    className="h-14 w-full rounded-2xl border border-slate-200 bg-white ps-11 pe-4 outline-none focus:border-primary dark:border-white/10 dark:bg-white/5 dark:text-white"
                />
            </div>

            {loading ? (
                <LoadingRows />
            ) : error ? (
                <ErrorBox error={error} onRetry={reload} />
            ) : users.length === 0 ? (
                <Empty text={t("noResults")} />
            ) : (
                <div className="border-t border-slate-200/70 dark:border-white/10">
                    {users.map((u) => (
                        <div key={idOf(u)} className={rowCls}>
                            <Avatar name={u.name} />
                            <p className="min-w-0 flex-1 truncate text-lg text-slate-900 dark:text-white">{u.name}</p>
                            <span className={`${chip} bg-slate-100 text-slate-700 dark:bg-white/10 dark:text-slate-200`}>
                                {t(u.role)}
                            </span>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

/* ================= Verification ================= */
export function VerificationTab() {
    const { t, lang } = useSettings();
    const locale = lang === "ar" ? "ar-EG" : "en-US";
    const { data, loading, error, reload } = useApi(getVerifications, []);

    const [items, setItems] = useState([]);
    const [busy, setBusy] = useState(null); // id الطلب اللي بيتنفذ
    const [actionError, setActionError] = useState("");

    useEffect(() => {
        if (data) setItems(asList(data));
    }, [data]);

    const review = async (id, status) => {
        setBusy(id);
        setActionError("");
        try {
            await reviewVerification(id, status); // PATCH /admin/verifications/:id
            setItems((list) => list.filter((i) => idOf(i) !== id)); // نشيله من القايمة بعد النجاح
        } catch (e) {
            setActionError(e.network ? t("err.network") : e.message || t("err.generic"));
        } finally {
            setBusy(null);
        }
    };

    if (loading) return <LoadingRows />;
    if (error) return <ErrorBox error={error} onRetry={reload} />;
    if (items.length === 0) return <Empty text={t("noResults")} />;

    return (
        <div>
            {actionError && <p className="mb-3 text-sm text-red-500">{actionError}</p>}
            <div className="border-t border-slate-200/70 dark:border-white/10">
                {items.map((v) => {
                    const id = idOf(v);
                    return (
                        <div key={id} className={`${rowCls} flex-wrap`}>
                            <Avatar name={v.name} />
                            <div className="min-w-0 flex-1">
                                <p className="truncate text-lg text-slate-900 dark:text-white">{v.name}</p>
                                <p className="truncate text-sm text-slate-500 dark:text-slate-400">
                                    {[v.specialty, v.license, fmtDate(v.submittedAt, locale)].filter(Boolean).join(" · ")}
                                </p>
                            </div>
                            <div className="flex gap-2">
                                <button
                                    type="button"
                                    disabled={busy === id}
                                    onClick={() => review(id, "approved")}
                                    className="h-11 rounded-xl bg-primary px-5 font-bold text-white hover:bg-primary-dark disabled:opacity-50"
                                >
                                    {t("approve")}
                                </button>
                                <button
                                    type="button"
                                    disabled={busy === id}
                                    onClick={() => review(id, "rejected")}
                                    className="h-11 rounded-xl border border-slate-200 px-5 font-bold text-slate-700 hover:bg-slate-50 disabled:opacity-50 dark:border-white/10 dark:text-slate-200 dark:hover:bg-white/5"
                                >
                                    {t("reject")}
                                </button>
                            </div>
                        </div>
                    );
                })}
            </div>
        </div>
    );
}

/* ================= Subscriptions ================= */
const STATUS = {
    active: { key: "statusActive", cls: "bg-primary/10 text-primary" },
    past_due: { key: "statusPastDue", cls: "bg-amber-100 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300" },
    canceled: { key: "statusCanceled", cls: "bg-slate-100 text-slate-600 dark:bg-white/10 dark:text-slate-300" },
};

export function SubscriptionsTab() {
    const { t } = useSettings();
    const { data, loading, error, reload } = useApi(getSubscriptions, []);
    const items = asList(data);

    if (loading) return <LoadingRows />;
    if (error) return <ErrorBox error={error} onRetry={reload} />;
    if (items.length === 0) return <Empty text={t("noResults")} />;

    return (
        <div className="border-t border-slate-200/70 dark:border-white/10">
            {items.map((s) => {
                const st = STATUS[s.status] || STATUS.canceled;
                return (
                    <div key={idOf(s)} className={rowCls}>
                        <Avatar name={s.userName} />
                        <div className="min-w-0 flex-1">
                            <p className="truncate text-lg text-slate-900 dark:text-white">{s.userName}</p>
                            <p className="truncate text-sm text-slate-500 dark:text-slate-400">{s.plan}</p>
                        </div>
                        <span className="font-bold text-slate-900 dark:text-white">
                            ${s.amount}
                            <span className="font-normal text-slate-500 dark:text-slate-400">{t("perMonth")}</span>
                        </span>
                        <span className={`${chip} ${st.cls}`}>{t(st.key)}</span>
                    </div>
                );
            })}
        </div>
    );
}

/* ================= Audit log ================= */
export function AuditTab() {
    const { t, lang } = useSettings();
    const locale = lang === "ar" ? "ar-EG" : "en-US";
    const { data, loading, error, reload } = useApi(getAuditLog, []);
    const items = asList(data);

    if (loading) return <LoadingRows />;
    if (error) return <ErrorBox error={error} onRetry={reload} />;
    if (items.length === 0) return <Empty text={t("noResults")} />;

    return (
        <div className="border-t border-slate-200/70 dark:border-white/10">
            {items.map((e) => (
                <div key={idOf(e)} className={rowCls}>
                    <Avatar name={e.actor} size="h-11 w-11" />
                    <p className="min-w-0 flex-1 text-slate-800 dark:text-slate-100">
                        <span className="font-bold">{e.actor}</span> · {e.action}
                    </p>
                    <span className="shrink-0 text-sm text-slate-500 dark:text-slate-400">{fmtDate(e.createdAt, locale)}</span>
                </div>
            ))}
        </div>
    );
}