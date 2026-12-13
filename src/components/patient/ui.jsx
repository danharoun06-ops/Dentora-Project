/**
 * components/patient/ui.jsx — حاجات مشتركة بين كل صفحات المريض.
 *   card       ← كلاسات الكارت الأبيض (بيتغيّر في الدارك مود)
 *   inputCls   ← شكل خانات الإدخال في صفحة الإعدادات
 *   PageHeader ← العنوان الكبير + الوصف + (اختياري) زرار على الجنب
 */
export const card =
    "rounded-3xl border border-slate-200/70 bg-white shadow-sm dark:border-white/10 dark:bg-white/5";

export const inputCls =
    "h-14 w-full rounded-2xl border bg-white px-4 text-base outline-none transition dark:bg-white/5 dark:text-white";

export function PageHeader({ title, subtitle, action }) {
    return (
        <div className="mb-8 flex flex-wrap items-start justify-between gap-4">
            <div>
                <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl dark:text-white">
                    {title}
                </h1>
                {subtitle && <p className="mt-2 text-slate-500 dark:text-slate-400">{subtitle}</p>}
            </div>
            {action}
        </div>
    );
}
