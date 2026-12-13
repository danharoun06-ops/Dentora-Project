"use client";

import { useState } from "react";
import Link from "next/link";
import { Volume2, Sparkles, ArrowRight, ArrowLeft } from "lucide-react";
import AuthLayout from "../../components/AuthLayout";
import { useSettings } from "../../context/SettingsContext";
import { CHARACTERS } from "../../data/characters";

export default function ChildJourney() {
    const { t, lang } = useSettings();
    const [step, setStep] = useState("form"); // form | watch
    const [name, setName] = useState("");
    const [characterId, setCharacterId] = useState(null);
    const [error, setError] = useState("");
    const [greeting, setGreeting] = useState("");
    const [loadingGreeting, setLoadingGreeting] = useState(false);
    const [videoFailed, setVideoFailed] = useState(false);

    const character = CHARACTERS.find((c) => c.id === characterId);

    const start = async () => {
        const clean = name.trim();
        if (clean.length < 2) return setError(t("childNameReq"));
        if (!character) return setError(t("childPickReq"));
        setError("");

        try {
            localStorage.setItem("childProfile", JSON.stringify({ name: clean, character: character.id }));
        } catch {
            /* ignore */
        }

        setVideoFailed(false);
        setStep("watch");
        setLoadingGreeting(true);
        try {
            const res = await fetch("/api/child-greeting", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ name: clean, character: character.id, lang }),
            });
            const data = await res.json();
            setGreeting(data.text || "");
        } catch {
            setGreeting("");
        } finally {
            setLoadingGreeting(false);
        }
    };

    const speak = () => {
        if (!greeting || typeof window === "undefined" || !window.speechSynthesis) return;
        window.speechSynthesis.cancel();
        const u = new SpeechSynthesisUtterance(greeting);
        u.lang = lang === "ar" ? "ar-EG" : "en-US";
        u.rate = 0.95;
        u.pitch = 1.2; // صوت أخف شوية للأطفال
        window.speechSynthesis.speak(u);
    };

    const back = () => {
        if (typeof window !== "undefined") window.speechSynthesis?.cancel();
        setStep("form");
    };

    /* ---------------- شاشة الفرجة ---------------- */
    if (step === "watch" && character) {
        return (
            <AuthLayout>
                <h1 className="text-3xl font-extrabold text-slate-900 dark:text-white">
                    {t("childHi")} {name.trim()} {character.emoji}
                </h1>
                <p className="mb-5 mt-2 text-slate-500 dark:text-slate-400">{t("childWatching")}</p>

                {/* الفيديو */}
                <div className="overflow-hidden rounded-3xl bg-black shadow-lg">
                    {videoFailed ? (
                        <div className={`grid aspect-video place-items-center bg-gradient-to-br ${character.color}`}>
                            <div className="text-center text-white">
                                <div className="animate-bounce text-8xl">{character.emoji}</div>
                                <p className="mt-2 font-bold">{t("childVideoSoon")}</p>
                            </div>
                        </div>
                    ) : (
                        <video
                            key={character.id}
                            className="aspect-video w-full"
                            src={character.video}
                            controls
                            autoPlay
                            loop
                            playsInline
                            onError={() => setVideoFailed(true)}
                        />
                    )}
                </div>

                {/* رسالة الشخصية (AI) */}
                <div className="mt-5 flex items-start gap-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-white/10 dark:bg-white/5">
                    <span className="text-4xl">{character.emoji}</span>
                    <div className="flex-1">
                        {loadingGreeting ? (
                            <p className="flex items-center gap-2 text-slate-500 dark:text-slate-400">
                                <Sparkles size={16} className="animate-pulse" /> {t("childLoading")}
                            </p>
                        ) : (
                            <p className="text-slate-800 dark:text-slate-100">{greeting}</p>
                        )}
                    </div>
                    {!loadingGreeting && greeting && (
                        <button
                            type="button"
                            onClick={speak}
                            aria-label={t("childListen")}
                            className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition hover:bg-primary/20"
                        >
                            <Volume2 size={20} />
                        </button>
                    )}
                </div>

                <button type="button" onClick={back} className="mt-6 inline-flex items-center gap-2 font-bold text-primary">
                    <ArrowLeft size={18} className="rtl:rotate-180" /> {t("childChange")}
                </button>
            </AuthLayout>
        );
    }

    /* ---------------- شاشة الاسم + الشخصية ---------------- */
    return (
        <AuthLayout>
            <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">{t("childTitle")}</h1>

            <label className="mt-6 block text-sm font-bold text-slate-700 dark:text-slate-200" htmlFor="child-name">
                {t("childNameLabel")}
            </label>
            <input
                id="child-name"
                value={name}
                maxLength={30}
                onChange={(e) => setName(e.target.value)}
                placeholder={t("childNamePh")}
                className="mt-2 w-full rounded-2xl border-[1.5px] border-slate-200 bg-white px-5 py-4 text-lg outline-none transition focus:border-primary dark:border-white/10 dark:bg-white/5 dark:text-white"
            />

            <p className="mb-3 mt-6 text-sm font-bold text-slate-700 dark:text-slate-200">{t("childPick")}</p>
            <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {CHARACTERS.map((c) => {
                    const active = c.id === characterId;
                    return (
                        <button
                            key={c.id}
                            type="button"
                            onClick={() => setCharacterId(c.id)}
                            aria-pressed={active}
                            className={`rounded-2xl border-[1.5px] p-4 text-center transition hover:-translate-y-0.5 hover:shadow-lg ${active
                                    ? "border-primary bg-primary/10 shadow-lg"
                                    : "border-slate-200 bg-white dark:border-white/10 dark:bg-white/5"
                                }`}
                        >
                            <span className="block text-5xl">{c.emoji}</span>
                            <span className="mt-2 block text-sm font-bold text-slate-900 dark:text-white">{c[lang]}</span>
                        </button>
                    );
                })}
            </div>

            {error && <p className="mt-4 text-sm font-semibold text-red-500">{error}</p>}

            <button
                type="button"
                onClick={start}
                className="mt-6 flex w-full items-center justify-center gap-2 rounded-2xl bg-primary px-6 py-4 text-lg font-bold text-white transition hover:bg-primary-dark"
            >
                {t("childStart")} <ArrowRight size={20} className="rtl:rotate-180" />
            </button>

            <Link href="/patient-type" className="mt-5 inline-block font-bold text-primary">
                {t("back")}
            </Link>
        </AuthLayout>
    );
}