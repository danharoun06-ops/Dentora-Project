/**
 * api/data.js — كل طلبات البيانات (مريض + دكتور) في مكان واحد.
 * NEXT_PUBLIC_DEMO=true  => بيانات تجريبية من data/mock*.js
 * NEXT_PUBLIC_DEMO=false => الباك اند الحقيقي (الـ endpoints جنب كل دالة)
 * شكل الـ response لازم يطابق الـ mock بتاع نفس الدالة.
 */
import { api, DEMO, sleep } from "./client";
import { STATS, UPCOMING, DENTISTS, TIME_SLOTS, TOOTH_STATUS, TOOTH_HISTORY, NOTIFICATIONS } from "../data/mock";
import { CLINIC, DENTIST_PROFILE } from "../data/mockDentist";

const demo = async (value, ms = 300) => {
    await sleep(ms);
    return value;
};

// دور المستخدم الحالي (بيتحفظ وقت login) — بيحدد endpoint الملف الشخصي
const role = () => (typeof window !== "undefined" && localStorage.getItem("role")) || "patient";
const meBase = () => (role() === "dentist" ? "/dentists/me" : "/patients/me");

/* ===================== مشترك (مريض + دكتور) ===================== */

// GET /patients/me/records   (الدكتور: GET /patients/:id/records)
// => { status: { "14": "monitor" }, history: { "14": [{ date, note }] } }
export const getRecords = (patientId) =>
    DEMO
        ? demo({ status: TOOTH_STATUS, history: TOOTH_HISTORY })
        : api(patientId ? `/patients/${patientId}/records` : "/patients/me/records");

// GET /notifications  => [{ id, icon: "calendar"|"xray"|"bell", message, read }]
export const getNotifications = () => (DEMO ? demo(NOTIFICATIONS) : api("/notifications"));
// PATCH /notifications/read-all   |   PATCH /notifications/:id/read
export const markAllRead = () => (DEMO ? demo({ ok: true }, 0) : api("/notifications/read-all", { method: "PATCH" }));
export const markRead = (id) => (DEMO ? demo({ ok: true }, 0) : api(`/notifications/${id}/read`, { method: "PATCH" }));

// PATCH /patients/me  أو  /dentists/me   { name, email, emailReminders, smsAlerts }
export const updateProfile = (payload) => (DEMO ? demo({ ok: true }) : api(meBase(), { method: "PATCH", body: payload }));

/* ===================== دكتور ===================== */

// GET /dentists/me/dashboard
// => { stats:{patients,today,xraysToReview,reports}, patients:[...], appointments:[...], xrayReviews:[...] }
export const getClinicDashboard = () => (DEMO ? demo(CLINIC) : api("/dentists/me/dashboard"));

// GET /dentists/me  => { name, specialty, years, city, verified, plan, billing }
export const getDentistProfile = () => (DEMO ? demo(DENTIST_PROFILE) : api("/dentists/me"));

// POST /subscription { plan: "starter"|"professional"|"clinic", billing: "monthly"|"yearly" }
export const changePlan = (payload) => (DEMO ? demo(payload) : api("/subscription", { method: "POST", body: payload }));

// GET /subscription/portal  => { url }  (صفحة إدارة الاشتراك/الدفع) — في الـ demo بترجّع null
export const openBillingPortal = async () => (DEMO ? null : (await api("/subscription/portal")).url || null);

/* ===================== مريض ===================== */

// GET /patients/me/dashboard  => { stats:{nextVisit,records,xrays,xraysPending,reports}, upcoming:[...] }
export const getDashboard = () => (DEMO ? demo({ stats: STATS, upcoming: UPCOMING }) : api("/patients/me/dashboard"));

// GET /dentists  => [{ id, name, specialty, rating, price }]
export const getDentists = () => (DEMO ? demo(DENTISTS) : api("/dentists"));

// GET /dentists/:id/slots?date=YYYY-MM-DD  => [{ time: "09:00", available: true }]
export const getSlots = (dentistId, date) => (DEMO ? demo(TIME_SLOTS, 150) : api(`/dentists/${dentistId}/slots?date=${date}`));

// POST /appointments { dentistId, date, time }   (409 = الميعاد اتحجز)
export const bookAppointment = (payload) => (DEMO ? demo({ ok: true }) : api("/appointments", { method: "POST", body: payload }));