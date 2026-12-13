"use client";

import { useRouter } from "next/navigation";
import { UserRound, Baby } from "lucide-react";
import AuthLayout from "../../components/AuthLayout";
import { useSettings } from "../../context/SettingsContext";

const OPTIONS = [
    { id: "adult", icon: UserRound, href: "/patient" },
    { id: "child", icon: Baby, href: "/child-journey" },
];

export default function PatientType() {
    const { t } = useSettings();
    const router = useRouter();

    const choose = (option) => {
        try {
            localStorage.setItem("patientType", option.id); 
        } catch {
            /* ignore */
        }
        router.push(option.href);
    };

    return (
        <AuthLayout>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
                {t("whoTitle")}
            </h1>
            <p className="mb-6 mt-3 text-slate-500 dark:text-slate-400">{t("whoSub")}</p>

            <div className="grid gap-4 sm:grid-cols-2">
                {OPTIONS.map((option) => {
                    const Icon = option.icon;
                    return (
                        <button
                            key={option.id}
                            type="button"
                            onClick={() => choose(option)}
                            className="rounded-2xl border-[1.5px] border-slate-200 bg-white p-6 text-start shadow-sm transition hover:-translate-y-0.5 hover:border-primary hover:shadow-lg dark:border-white/10 dark:bg-white/5"
                        >
                            <span className="grid h-14 w-14 place-items-center rounded-2xl bg-primary/10 text-primary">
                                <Icon size={28} />
                            </span>
                            <span className="mt-4 block text-lg font-bold text-slate-900 dark:text-white">
                                {t(option.id)}
                            </span>
                            <span className="mt-1 block text-sm text-slate-500 dark:text-slate-400">
                                {t(`${option.id}Desc`)}
                            </span>
                        </button>
                    );
                })}
            </div>
        </AuthLayout>
    );
}