/**
 * data/mock.js — بيانات تجريبية لصفحات المريض.
 * كلها هتتبدّل بنتايج الـ API لما الباك إند يجهز (شوف README.md قسم "صفحات المريض").
 */

// الدكاترة (صفحة الحجز)
export const DENTISTS = [
    { id: "salma", name: "Dr. Salma Hassan", specialty: "Orthodontist", rating: 4.9, price: 40 },
    { id: "omar", name: "Dr. Omar Farouk", specialty: "Endodontist", rating: 4.8, price: 55 },
    { id: "nour", name: "Dr. Nour El-Din", specialty: "Cosmetic Dentist", rating: 4.7, price: 65 },
];

// المواعيد المتاحة في اليوم (available=false يعني محجوز)
// المفروض تتجاب من الباك إند حسب الدكتور واليوم
export const TIME_SLOTS = [
    { time: "09:00", available: true },
    { time: "09:30", available: true },
    { time: "10:30", available: true },
    { time: "11:00", available: false },
    { time: "13:00", available: true },
    { time: "14:30", available: true },
    { time: "15:00", available: true },
    { time: "16:30", available: true },
];

// أرقام الداشبورد
export const STATS = { nextVisit: "Nov 3", records: 18, xrays: 6, xraysPending: 1, reports: 9 };

// المواعيد القادمة (tone = لون الشارة: teal | amber)
export const UPCOMING = [
    { id: 1, doctor: "Dr. Salma Hassan", reason: "Braces adjustment", when: "Nov 3 · 10:30", tone: "teal" },
    { id: 2, doctor: "Dr. Omar Farouk", reason: "Root canal review", when: "Nov 12 · 14:00", tone: "amber" },
];

// حالة الأسنان (اللي مش مكتوبة هنا = سليمة)
export const TOOTH_STATUS = { 14: "monitor", 28: "review" };

// تاريخ كل سنّة
export const TOOTH_HISTORY = {
    14: [
        { date: "Oct 2026", note: "Routine checkup" },
        { date: "Mar 2025", note: "Scaling & polish" },
        { date: "Jan 2024", note: "Panoramic X-ray" },
    ],
    28: [{ date: "Oct 2026", note: "Routine checkup" }],
};

// الإشعارات (key = مفتاح النص في i18n)
export const NOTIFICATIONS = [
    { id: 1, icon: "calendar", key: "n1" },
    { id: 2, icon: "xray", key: "n2" },
    { id: 3, icon: "bell", key: "n3" },
];
