"use client";

/**
 * app/patient/settings/page.jsx — الملف الشخصي والإعدادات (/patient/settings و /dentist/settings).
 *
 *  - البيانات الشخصية (الاسم والإيميل) بنفس قواعد validators.js وزرار Save changes.
 *  - التفضيلات: Dark mode و Arabic (RTL) مربوطين بنفس زراري الـ Topbar (SettingsContext).
 *    Email reminders و SMS alerts بيتحفظوا في localStorage وبيتبعتوا مع الحفظ.
 * الحفظ من api/data.js → updateProfile()  (PATCH /patients/me أو /dentists/me حسب الدور)
 */

import { useEffect, useState } from "react";
import { useSettings } from "../../../context/SettingsContext";
import { useCurrentUser } from "../../../hooks/useCurrentUser";
import { usePersistedState } from "../../../hooks/usePersistedState";
import { card, inputCls, PageHeader } from "../../../components/patient/ui";
import { validateName, validateEmail } from "../../../utils/validators";
import { updateProfile } from "../../../api/data";

// مفتاح تشغيل/إيقاف (switch)
function Toggle({ label, checked, onChange }) {
    return (
        <div className="flex items-center justify-between py-3">
            <span className="text-slate-800 dark:text-slate-200">{label}</span>
            <button
                type="button"
                role="switch"
                aria-checked={checked}
                aria-label={label}
                onClick={() => onChange(!checked)}
                className={`relative h-8 w-14 rounded-full transition-colors ${checked ? "bg-primary" : "bg-slate-200 dark:bg-white/15"
                    }`}
            >
                <span
                    className={`absolute start-1 top-1 h-6 w-6 rounded-full bg-white shadow transition-transform ${checked ? "translate-x-6 rtl:-translate-x-6" : ""
                        }`}
                />
            </button>
        </div>
    );
}

export default function SettingsPage() {
    const { t, lang, theme, toggleLang, toggleTheme } = useSettings();
    const user = useCurrentUser();

    const [form, setForm] = useState({ name: "", email: "" });
    const [touched, setTouched] = useState({});
    const [saved, setSaved] = useState(false);
    const [saving, setSaving] = useState(false);
    const [saveError, setSaveError] = useState(false);
    const [emailReminders, setEmailReminders] = usePersistedState("pref.emailReminders", true);
    const [smsAlerts, setSmsAlerts] = usePersistedState("pref.smsAlerts", false);

    // نملّا الفورم ببيانات المستخدم لما تتحمّل
    useEffect(() => {
        setForm({ name: user.name, email: user.email });
    }, [user.name, user.email]);

    const errors = { name: validateName(form.name), email: validateEmail(form.email) };
    const showError = (f) => (touched[f] && errors[f] ? t(errors[f]) : "");

    const handleChange = (e) => {
        setForm((p) => ({ ...p, [e.target.name]: e.target.value }));
        setSaved(false);
        setSaveError(false);
    };

    const save = async (e) => {
        e.preventDefault();
        setTouched({ name: true, email: true });
        if (errors.name || errors.email) return;

        const payload = {
            name: form.name.trim(),
            email: form.email.trim().toLowerCase(),
            emailReminders,
            smsAlerts,
        };
        setSaving(true);
        setSaveError(false);
        try {
            await updateProfile(payload);
            localStorage.setItem("user", JSON.stringify({ name: payload.name, email: payload.email }));
            window.dispatchEvent(new Event("user-updated")); // عشان الاسم يتحدّث في كل الصفحات
            setSaved(true);
        } catch {
            setSaveError(true);
        } finally {
            setSaving(false);
        }
    };

    const fieldCls = (f) =>
        `${inputCls} ${showError(f) ? "border-red-500" : "border-slate-200 focus:border-primary dark:border-white/10"}`;

    return (
        <>
            <PageHeader title={t("settingsTitle")} />

            <div className="grid gap-6 lg:grid-cols-2">
                <form onSubmit={save} noValidate className={`${card} p-6`}>
                    <h2 className="mb-5 text-xl font-bold text-slate-900 dark:text-white">{t("personalInfo")}</h2>

                    <div className="mb-4">
                        <input name="name" value={form.name} onChange={handleChange}
                            onBlur={() => setTouched((p) => ({ ...p, name: true }))}
                            placeholder={t("fullName")} aria-label={t("fullName")} className={fieldCls("name")} />
                        {showError("name") && <p className="mt-1.5 ps-1 text-sm text-red-500">{showError("name")}</p>}
                    </div>

                    <div className="mb-5">
                        <input name="email" type="email" value={form.email} onChange={handleChange}
                            onBlur={() => setTouched((p) => ({ ...p, email: true }))}
                            placeholder={t("email")} aria-label={t("email")} className={fieldCls("email")} />
                        {showError("email") && <p className="mt-1.5 ps-1 text-sm text-red-500">{showError("email")}</p>}
                    </div>

                    <div className="flex items-center gap-4">
                        <button
                            disabled={saving}
                            className="h-12 rounded-2xl bg-primary px-6 font-bold text-white shadow-lg shadow-primary/30 hover:bg-primary-dark disabled:opacity-60"
                        >
                            {t("saveChanges")}
                        </button>
                        {saved && <span className="text-sm font-semibold text-primary">{t("savedMsg")}</span>}
                        {saveError && <span className="text-sm font-semibold text-red-500">{t("err.generic")}</span>}
                    </div>
                </form>

                <section className={`${card} p-6`}>
                    <h2 className="mb-3 text-xl font-bold text-slate-900 dark:text-white">{t("preferences")}</h2>
                    <Toggle label={t("darkMode")} checked={theme === "dark"} onChange={toggleTheme} />
                    <Toggle label={t("arabicRtl")} checked={lang === "ar"} onChange={toggleLang} />
                    <Toggle label={t("emailReminders")} checked={emailReminders} onChange={setEmailReminders} />
                    <Toggle label={t("smsAlerts")} checked={smsAlerts} onChange={setSmsAlerts} />
                </section>
            </div>
        </>
    );
}