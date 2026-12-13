// دالة موحدة للطلبات: بتضيف الـ token تلقائيًا وبترمي خطأ منظم
export const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000/api";
// true = بيانات تجريبية للمعاينة بس (من ملف .env)
export const USE_MOCK = process.env.NEXT_PUBLIC_USE_MOCK === "true";

export async function apiFetch(path, { method = "GET", body } = {}) {
    const token = typeof window !== "undefined" ? localStorage.getItem("token") : null;

    const headers = {};
    if (body) headers["Content-Type"] = "application/json";
    if (token) headers.Authorization = `Bearer ${token}`;

    let res;
    try {
        res = await fetch(`${API_URL}${path}`, {
            method,
            headers,
            body: body ? JSON.stringify(body) : undefined,
        });
    } catch {
        throw { network: true }; // السيرفر مش شغال
    }

    const data = await res.json().catch(() => ({}));
    if (!res.ok) throw { status: res.status, message: data.message };
    return data;
}

// الرد ممكن يبقى [ ... ] أو { items: [ ... ] }
export const asList = (data) => (Array.isArray(data) ? data : data?.items ?? []);

// MongoDB بيرجّع _id، وغيره بيرجّع id
export const idOf = (item) => item.id ?? item._id;