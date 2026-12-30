// طلبات صفحات الأدمن (كلها محتاجة token بتاع أدمن)
import { apiFetch, USE_MOCK } from "./client";
import { adminMock } from "../data/adminMock";

// بيحاكي تأخير الشبكة في الوضع التجريبي
const later = (value) => new Promise((resolve) => setTimeout(() => resolve(value), 350));

export const getStats = () => (USE_MOCK ? later(adminMock.stats()) : apiFetch("/admin/stats"));

export const getUsers = (q = "") => {
    if (USE_MOCK) {
        const s = q.trim().toLowerCase();
        return later({
            items: adminMock.users.filter(
                (u) => !s || u.name.toLowerCase().includes(s) || u.email.toLowerCase().includes(s)
            ),
        });
    }
    return apiFetch(`/admin/users?q=${encodeURIComponent(q.trim())}&limit=20`);
};

export const getVerifications = () =>
    USE_MOCK ? later({ items: adminMock.verifications() }) : apiFetch("/admin/verifications?status=pending");

export const reviewVerification = (id, status) =>
    USE_MOCK ? later({ ok: true }) : apiFetch(`/admin/verifications/${id}`, { method: "PATCH", body: { status } });

export const getSubscriptions = () =>
    USE_MOCK ? later({ items: adminMock.subscriptions }) : apiFetch("/admin/subscriptions");

export const getAuditLog = () =>
    USE_MOCK ? later({ items: adminMock.auditLog() }) : apiFetch("/admin/audit-log");
