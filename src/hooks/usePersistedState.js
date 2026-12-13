"use client";

/**
 * hooks/usePersistedState.js — زي useState بس القيمة بتتحفظ في localStorage.
 * بنبدأ بالقيمة الافتراضية وبعدين نقرا المحفوظ (عشان نتجنب Hydration mismatch).
 * الاستخدام:  const [on, setOn] = usePersistedState("pref.sms", false);
 */
import { useEffect, useState } from "react";

export function usePersistedState(key, initial) {
    const [value, setValue] = useState(initial);
    const [ready, setReady] = useState(false);

    useEffect(() => {
        try {
            const saved = localStorage.getItem(key);
            if (saved !== null) setValue(JSON.parse(saved));
        } catch {
            /* ignore */
        }
        setReady(true);
    }, [key]);

    useEffect(() => {
        if (!ready) return; // ما نكتبش القيمة الافتراضية فوق المحفوظة
        try {
            localStorage.setItem(key, JSON.stringify(value));
        } catch {
            /* ignore */
        }
    }, [key, value, ready]);

    return [value, setValue];
}
