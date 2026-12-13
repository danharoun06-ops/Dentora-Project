/**
 * i18n-dentist.js — نصوص صفحات الدكتور + رسايل مشتركة جديدة (إنجليزي / عربي).
 * بيتدمج تلقائيًا مع i18n-patient.js (آخر ٣ سطور في الملف ده).
 * {n} في النص = رقم بيتبدّل بـ .replace("{n}", ...) في الصفحة.
 */

export const dentistEn = {
    Profile: "Profile",
    loading: "Loading…",
    noItems: "Nothing here yet.",

    // داشبورد الدكتور
    clinicOverview: "Clinic overview",
    appointmentsToday: "{n} appointments today",
    statPatients: "Patients",
    statToday: "Today",
    statXraysReview: "X-rays to review",
    aiPreScreened: "AI pre-screened",
    tabPatients: "Patients",
    tabAppointments: "Appointments",
    tabXrayReviews: "X-ray reviews",
    statusActive: "Active",
    statusInactive: "Inactive",
    statusNew: "New",

    // ملف الدكتور والاشتراك
    dentistProfile: "Dentist profile",
    verified: "Verified",
    yearsShort: "years",
    subscription: "Subscription",
    monthly: "Monthly",
    yearly: "Yearly",
    currentPlan: "Current plan",
    upgrade: "Upgrade",
    manage: "Manage",
    perMonth: "/mo",
    billedYearly: "billed yearly",
    planStarter: "Starter",
    planProfessional: "Professional",
    planClinic: "Clinic",
    planStarterF1: "50 patients",
    planStarterF2: "Basic reports",
    planProF1: "Unlimited patients",
    planProF2: "AI X-ray screening",
    planProF3: "Priority support",
    planClinicF1: "Up to 10 dentists",
    planClinicF2: "Audit & analytics",

    // رسايل مشتركة
    demoResults: "Demo results — not a real analysis.",
    botError: "Couldn't reach the assistant, please try again.",
    errSlotTaken: "That time was just taken, please pick another.",
};

export const dentistAr = {
    Profile: "الملف الشخصي",
    loading: "جاري التحميل…",
    noItems: "مفيش حاجة هنا لحد دلوقتي.",

    clinicOverview: "نظرة عامة على العيادة",
    appointmentsToday: "{n} مواعيد النهارده",
    statPatients: "المرضى",
    statToday: "النهارده",
    statXraysReview: "أشعة للمراجعة",
    aiPreScreened: "فحص أولي بالذكاء الاصطناعي",
    tabPatients: "المرضى",
    tabAppointments: "المواعيد",
    tabXrayReviews: "مراجعة الأشعة",
    statusActive: "نشط",
    statusInactive: "غير نشط",
    statusNew: "جديد",

    dentistProfile: "ملف الدكتور",
    verified: "موثّق",
    yearsShort: "سنة",
    subscription: "الاشتراك",
    monthly: "شهري",
    yearly: "سنوي",
    currentPlan: "الخطة الحالية",
    upgrade: "ترقية",
    manage: "إدارة",
    perMonth: "/شهر",
    billedYearly: "بتتحاسب سنويًا",
    planStarter: "البداية",
    planProfessional: "الاحترافية",
    planClinic: "العيادة",
    planStarterF1: "50 مريض",
    planStarterF2: "تقارير أساسية",
    planProF1: "مرضى بلا حد",
    planProF2: "فحص الأشعة بالذكاء الاصطناعي",
    planProF3: "دعم بأولوية",
    planClinicF1: "لحد 10 دكاترة",
    planClinicF2: "مراجعة وتحليلات",

    demoResults: "نتايج تجريبية — مش تحليل حقيقي.",
    botError: "معرفتش أوصل للمساعد، حاول تاني.",
    errSlotTaken: "الميعاد ده اتحجز، اختار ميعاد تاني.",
};