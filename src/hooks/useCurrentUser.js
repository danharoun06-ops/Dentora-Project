"use client";

/**
 * hooks/useCurrentUser.js — بيرجّع { name, email } للمستخدم الحالي.
 *  1) من localStorage["user"] (بيتكتب وقت login/register ووقت حفظ الإعدادات)
 *  2) لو مسجّل دخول ومفيش اسم محفوظ: بيجيبه من الباك اند (/patients/me أو /dentists/me)
 *  3) من غير login (وضع الـ demo): مستخدم تجريبي — مريض أو دكتور حسب الصفحة
 * بيتحدّث لوحده لما صفحة الإعدادات تبعت حدث "user-updated".
 */
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { api, DEMO } from "../api/client";

const DEMO_PATIENT = { name: "Layla Mahmoud", email: "layla@example.com" };
const DEMO_DENTIST = { name: "Dr. Salma Hassan", email: "salma@dentora.com" };
const EMPTY = { name: "", email: "" };

export function useCurrentUser() {
    const pathname = usePathname();
    const isDentist = !!pathname?.startsWith("/dentist");
    const [user, setUser] = useState(isDentist ? DEMO_DENTIST : DEMO_PATIENT);

    useEffect(() => {
        let alive = true;
        const fallback = isDentist ? DEMO_DENTIST : DEMO_PATIENT;

        const load = async () => {
            try {
                const token = localStorage.getItem("token");
                const saved = JSON.parse(localStorage.getItem("user") || "null");
                if (saved?.name) {
                    setUser({ name: saved.name, email: saved.email || "" });
                    return;
                }
                if (!token) {
                    setUser(fallback); // من غير login: المستخدم التجريبي
                    return;
                }
                setUser(EMPTY); // مسجّل دخول: ما نعرضش اسم تجريبي أبدًا
                if (DEMO) return;
                const me = await api(isDentist ? "/dentists/me" : "/patients/me");
                if (alive && me?.name) {
                    const next = { name: me.name, email: me.email || "" };
                    localStorage.setItem("user", JSON.stringify(next));
                    setUser(next);
                }
            } catch {
                /* ignore */
            }
        };

        load();
        window.addEventListener("user-updated", load);
        return () => {
            alive = false;
            window.removeEventListener("user-updated", load);
        };
    }, [isDentist]);

    return user;
}