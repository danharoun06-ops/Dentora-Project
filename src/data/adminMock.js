// بيانات تجريبية للمعاينة فقط (بتتستخدم لو NEXT_PUBLIC_USE_MOCK=true)
const daysAgo = (n) => {
    const d = new Date();
    d.setDate(d.getDate() - n);
    return d;
};
const hoursAgo = (n) => new Date(Date.now() - n * 3600 * 1000).toISOString();

export const adminMock = {
    stats: () => ({
        users: { total: 4812, change: 8.2 },
        dentists: { total: 326 },
        mrr: { amount: 18400, change: 12 },
        aiScans: { total: 9140 },
        signups: [43, 60, 52, 76, 67, 92, 100].map((count, i) => ({
            date: daysAgo(6 - i).toISOString().slice(0, 10),
            count,
        })),
    }),

    users: [
        { id: 1, name: "Layla Mahmoud", email: "layla@example.com", role: "patient" },
        { id: 2, name: "Dr. Salma Hassan", email: "salma@example.com", role: "dentist" },
        { id: 3, name: "Karim Adel", email: "karim@example.com", role: "patient" },
        { id: 4, name: "Dr. Omar Farouk", email: "omar@example.com", role: "dentist" },
    ],

    verifications: () => [
        { id: 11, name: "Dr. Nour El-Din", email: "nour@example.com", specialty: "Cosmetic Dentist", license: "EG-45821", submittedAt: hoursAgo(5) },
        { id: 12, name: "Dr. Hana Samir", email: "hana@example.com", specialty: "Pediatric Dentist", license: "EG-39007", submittedAt: hoursAgo(26) },
    ],

    subscriptions: [
        { id: 21, userName: "Layla Mahmoud", plan: "Patient Plus", status: "active", amount: 9 },
        { id: 22, userName: "Dr. Salma Hassan", plan: "Dentist Pro", status: "active", amount: 40 },
        { id: 23, userName: "Karim Adel", plan: "Patient Plus", status: "past_due", amount: 9 },
    ],

    auditLog: () => [
        { id: 31, actor: "Admin", action: "Approved dentist Dr. Salma Hassan", createdAt: hoursAgo(2) },
        { id: 32, actor: "Layla Mahmoud", action: "Uploaded an X-ray", createdAt: hoursAgo(6) },
        { id: 33, actor: "Karim Adel", action: "Signed in", createdAt: hoursAgo(9) },
    ],

    notifications: () => [
        { id: 41, type: "verification", text: "A new dentist is waiting for verification", read: false, createdAt: hoursAgo(1) },
        { id: 42, type: "payment", text: "A subscription payment failed", read: false, createdAt: hoursAgo(4) },
        { id: 43, type: "system", text: "Your weekly report is ready", read: false, createdAt: hoursAgo(20) },
    ],
};