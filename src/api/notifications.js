// الإشعارات (نفس الـ endpoints لأي دور)
import { apiFetch, USE_MOCK } from "./client";
import { adminMock } from "../data/adminMock";

const later = (value) => new Promise((resolve) => setTimeout(() => resolve(value), 300));

export const getNotifications = () =>
    USE_MOCK ? later({ items: adminMock.notifications() }) : apiFetch("/notifications");

export const markAllNotificationsRead = () =>
    USE_MOCK ? later({ ok: true }) : apiFetch("/notifications/read-all", { method: "PATCH" });

export const markNotificationRead = (id) =>
    USE_MOCK ? later({ ok: true }) : apiFetch(`/notifications/${id}/read`, { method: "PATCH" });