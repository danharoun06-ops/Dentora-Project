"use client";

/**
 * app/patient/assistant/page.jsx — مساعد الأسنان الذكي (/patient/assistant و /dentist/assistant).
 *
 * شات بسيط: رسايل المستخدم بتتخزن كنص، ورسايل البوت إما نص حقيقي من الـ AI (text)
 * أو "مفتاح ترجمة" (key) للردود التجريبية عشان تتترجم لو اللغة اتغيّرت.
 * الرد بييجي من api/ai.js → askAssistant()  (POST /assistant/chat { message } => { reply })
 * NEXT_PUBLIC_REAL_AI=false = ردود تجريبية | true = الـ AI الحقيقي.
 */

import { useEffect, useRef, useState } from "react";
import { Bot, Send } from "lucide-react";
import { useSettings } from "../../../context/SettingsContext";
import { card, PageHeader } from "../../../components/patient/ui";
import { askAssistant } from "../../../api/ai";

export default function Assistant() {
    const { t } = useSettings();
    const [messages, setMessages] = useState([{ id: 0, from: "bot", key: "botGreeting" }]);
    const [input, setInput] = useState("");
    const [typing, setTyping] = useState(false);
    const boxRef = useRef(null);

    // ننزل لآخر رسالة كل ما تتضاف رسالة
    useEffect(() => {
        const el = boxRef.current;
        if (el) el.scrollTop = el.scrollHeight;
    }, [messages, typing]);

    const send = async (raw) => {
        const text = raw.trim();
        if (!text || typing) return;
        setMessages((m) => [...m, { id: Date.now(), from: "user", text }]);
        setInput("");
        setTyping(true);
        try {
            const reply = await askAssistant(text); // { text } أو { key }
            setMessages((m) => [...m, { id: Date.now() + 1, from: "bot", ...reply }]);
        } catch {
            setMessages((m) => [...m, { id: Date.now() + 1, from: "bot", key: "botError" }]);
        } finally {
            setTyping(false);
        }
    };

    const botAvatar = (
        <div className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-primary text-white">
            <Bot size={20} />
        </div>
    );

    return (
        <>
            <PageHeader title={t("assistantTitle")} />

            <section className={`${card} overflow-hidden`}>
                {/* الرسايل */}
                <div ref={boxRef} className="h-[420px] space-y-4 overflow-y-auto p-6">
                    {messages.map((m) =>
                        m.from === "bot" ? (
                            <div key={m.id} className="flex items-start gap-3">
                                {botAvatar}
                                <div className="max-w-[80%] whitespace-pre-wrap rounded-2xl bg-slate-100 px-5 py-3 text-slate-800 dark:bg-white/10 dark:text-slate-100">
                                    {m.text ?? t(m.key)}
                                </div>
                            </div>
                        ) : (
                            <div key={m.id} className="flex justify-end">
                                <div className="max-w-[80%] rounded-2xl bg-primary px-5 py-3 text-white">{m.text}</div>
                            </div>
                        )
                    )}

                    {/* مؤشر "بيكتب..." */}
                    {typing && (
                        <div className="flex items-start gap-3">
                            {botAvatar}
                            <div className="flex gap-1.5 rounded-2xl bg-slate-100 px-5 py-4 dark:bg-white/10">
                                {[0, 150, 300].map((d) => (
                                    <span key={d} className="h-2 w-2 animate-bounce rounded-full bg-slate-400" style={{ animationDelay: `${d}ms` }} />
                                ))}
                            </div>
                        </div>
                    )}
                </div>

                {/* الاقتراحات + خانة الكتابة */}
                <div className="border-t border-slate-200/70 p-5 dark:border-white/10">
                    <div className="mb-4 flex flex-wrap gap-2">
                        {["chipCavities", "chipWhitening"].map((k) => (
                            <button
                                key={k}
                                type="button"
                                onClick={() => send(t(k))}
                                className="rounded-full border border-slate-200 px-4 py-2 text-sm text-slate-700 hover:border-primary hover:text-primary dark:border-white/10 dark:text-slate-200"
                            >
                                {t(k)}
                            </button>
                        ))}
                    </div>

                    <form onSubmit={(e) => { e.preventDefault(); send(input); }} className="flex gap-3">
                        <input
                            value={input}
                            onChange={(e) => setInput(e.target.value)}
                            placeholder={t("askPlaceholder")}
                            className="h-14 flex-1 rounded-2xl border border-slate-200 bg-white px-5 outline-none focus:border-primary dark:border-white/10 dark:bg-white/5 dark:text-white"
                        />
                        <button
                            type="submit"
                            disabled={!input.trim() || typing}
                            aria-label="Send"
                            className="grid h-14 w-16 place-items-center rounded-2xl bg-primary text-white shadow-lg shadow-primary/30 hover:bg-primary-dark disabled:opacity-50"
                        >
                            <Send size={20} className="rtl:-scale-x-100" />
                        </button>
                    </form>
                    <p className="mt-3 text-sm text-slate-500 dark:text-slate-400">{t("assistantNote")}</p>
                </div>
            </section>
        </>
    );
}