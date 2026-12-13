/**
 * data/mockDentist.js — بيانات تجريبية لصفحات الدكتور (بتشتغل لما NEXT_PUBLIC_DEMO=true).
 * الشكل ده هو نفس الـ response المطلوب من الباك اند (شوف API_CONTRACT).
 */

// GET /dentists/me/dashboard
export const CLINIC = {
    stats: { patients: 248, today: 6, xraysToReview: 7, reports: 34 },
    patients: [
        { id: 1, name: "Layla Mahmoud", treatment: "Braces", status: "active" },
        { id: 2, name: "Karim Adel", treatment: "Root canal", status: "active" },
        { id: 3, name: "Mona Samir", treatment: "Whitening", status: "active" },
        { id: 4, name: "Youssef Nabil", treatment: "Checkup", status: "active" },
        { id: 5, name: "Hana Mostafa", treatment: "Implant", status: "active" },
    ],
    appointments: [
        { id: 1, patientId: 1, patient: "Layla Mahmoud", reason: "Braces adjustment", when: "Today · 09:00" },
        { id: 2, patientId: 2, patient: "Karim Adel", reason: "Root canal review", when: "Today · 10:30" },
        { id: 3, patientId: 3, patient: "Mona Samir", reason: "Whitening session", when: "Today · 12:00" },
        { id: 4, patientId: 4, patient: "Youssef Nabil", reason: "Routine checkup", when: "Today · 13:30" },
        { id: 5, patientId: 5, patient: "Hana Mostafa", reason: "Implant follow-up", when: "Today · 15:00" },
        { id: 6, patientId: 1, patient: "Layla Mahmoud", reason: "X-ray review", when: "Today · 16:30" },
    ],
    xrayReviews: [
        { id: 1, patientId: 1, patient: "Layla Mahmoud", date: "Nov 1", finding: "Possible early caries · tooth #14", severity: "monitor" },
        { id: 2, patientId: 2, patient: "Karim Adel", date: "Oct 30", finding: "Tooth #28 needs a closer look", severity: "review" },
        { id: 3, patientId: 3, patient: "Mona Samir", date: "Oct 28", finding: "No issues detected", severity: "clear" },
        { id: 4, patientId: 4, patient: "Youssef Nabil", date: "Oct 27", finding: "Possible early caries · tooth #19", severity: "monitor" },
        { id: 5, patientId: 5, patient: "Hana Mostafa", date: "Oct 25", finding: "Bone level check · tooth #3", severity: "review" },
        { id: 6, patientId: 2, patient: "Karim Adel", date: "Oct 22", finding: "No issues detected", severity: "clear" },
        { id: 7, patientId: 1, patient: "Layla Mahmoud", date: "Oct 18", finding: "No issues detected", severity: "clear" },
    ],
};

// GET /dentists/me
export const DENTIST_PROFILE = {
    name: "Dr. Salma Hassan",
    specialty: "Orthodontist",
    years: 12,
    city: "Cairo",
    verified: true,
    plan: "professional", // starter | professional | clinic
    billing: "monthly", // monthly | yearly
};