/**
 * api/session.js — حفظ ومسح جلسة المستخدم (token + user + role).
 * بتتستخدم في صفحات login و register وزرار logout.
 */
import { api, DEMO } from "./client";

// الصفحة الرئيسية لكل دور
export const homeFor = (role) => (role === "dentist" ? "/dentist" : "/patient");

/**
 * data     = رد الباك اند على login/register ({ token, user? })
 * role     = الدور اللي اختاره المستخدم في التابات
 * fallback = { name, email } نستخدمهم لو الباك اند ما رجّعش user (مثلًا من فورم التسجيل)
 * بترجّع الدور النهائي (الباك اند هو اللي بيحسم لو بعت user.role).
 */
export async function saveSession(data, role, fallback) {
    localStorage.setItem("token", data.token);
    const finalRole = data.user?.role || role;
    localStorage.setItem("role", finalRole);

    let user = data.user;
    if (!user?.name && !DEMO) {
        try {
            user = await api(finalRole === "dentist" ? "/dentists/me" : "/patients/me");
        } catch {
            /* ignore */
        }
    }
    if (!user?.name) user = fallback;
    if (user?.name) localStorage.setItem("user", JSON.stringify({ name: user.name, email: user.email || "" }));
    return finalRole;
}

export function clearSession() {
    ["token", "user", "role"].forEach((k) => localStorage.removeItem(k));
}