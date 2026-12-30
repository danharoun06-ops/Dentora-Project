/**
 * api/client.js — إعدادات الربط + دالة الطلبات الموحّدة.
 * كل الصفحات بتكلّم الباك اند والـ AI من هنا بس.
 *
 * المتغيرات (في ملف .env):
 *   NEXT_PUBLIC_API_URL   رابط الباك اند
 *   NEXT_PUBLIC_AI_URL    رابط الـ AI (سيبيه فاضي لو الـ AI على نفس الباك اند)
 *   NEXT_PUBLIC_DEMO      true = بيانات تجريبية | false = الباك اند الحقيقي
 *   NEXT_PUBLIC_REAL_AI   true = الـ AI الحقيقي | false = نتايج وردود تجريبية
 */
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
export const AI_URL = process.env.NEXT_PUBLIC_AI_URL || API_URL;
export const DEMO = process.env.NEXT_PUBLIC_DEMO === "true";
export const REAL_AI = process.env.NEXT_PUBLIC_REAL_AI === "true";

export const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

/**
 * api("/path", { method, body, isForm, base })
 *  - بيضيف الـ token لوحده (Authorization: Bearer ...)
 *  - 401 => بيمسح الجلسة ويرجّعك على /login
 *  - بيرمي { network: true } لو السيرفر مش شغال، و { status, message } لو رجّع خطأ
 */
export async function api(path, { method = "GET", body, isForm = false, base = API_URL } = {}) {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;
    let res;
    try {
        res = await fetch(`${base}${path}`, {
            method,
            headers: {
                ...(token ? { Authorization: `Bearer ${token}` } : {}),
                ...(body && !isForm ? { "Content-Type": "application/json" } : {}),
            },
            body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
        });
    } catch {
        throw { network: true };
    }
    if (res.status === 401) {
        ["token", "user", "role"].forEach((k) => localStorage.removeItem(k));
        window.location.href = "/login";
        throw { status: 401 };
    }
    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw { status: res.status, message: data.message };
    return data;
}

// ===== أسماء بتستخدمها صفحات الأدمن =====
export const apiFetch = api;
export const USE_MOCK = DEMO;

// بيرجّع مصفوفة، سواء الرد array أو { items: [...] }
export const asList = (data) => (Array.isArray(data) ? data : data?.items ?? []);

// MongoDB بيرجّع _id، والبيانات التجريبية غالباً id
export const idOf = (item) => item?._id ?? item?.id;
