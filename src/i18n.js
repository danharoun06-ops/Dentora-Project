/**
 * i18n.js — كل النصوص اللي بتظهر في الواجهة، بالإنجليزي (en) والعربي (ar).
 *
 * الاستخدام في أي كومبوننت:  const { t } = useSettings();  ثم  t("email")
 *
 * - المفتاح لازم يكون موجود في اللغتين بنفس الاسم.
 * - المفاتيح اللي فيها نقطة (زي "email.invalid") هي رسائل الفاليديشن اللي
 *   بترجعها utils/validators.js.
 * - المفاتيح اللي تبدأ بـ "err." هي رسائل أخطاء السيرفر والاتصال.
 * - المفاتيح patient / dentist / admin هي أسماء تابات الدور (نفس قيم role).
 * - المفاتيح adult / child هي اختيارات شاشة "مين المريض؟".
 * لإضافة لغة جديدة: ضيف object جديد هنا وزرار تبديل في AuthLayout.
 */
import { patientEn, patientAr } from "./i18n-patient";
import { adminEn, adminAr } from "./i18n-admin";

// كل النصوص هنا (إنجليزي / عربي). مفاتيح الفاليديشن زي "email.invalid" بترجع من validators.js
const base = {
  // ===== الإنجليزي =====
  en: {
    brand: "Dentora",
    heroTitle: "Smarter dental care, from first scan to final smile.",
    heroText: "Appointments, records and AI-assisted X-ray screening — always reviewed by your dentist.",
    aiMatch: "AI screening · 94% match",
    copyright: "© 2026 Dentora · Graduation project",

    welcome: "Welcome back",
    createTitle: "Create your account",
    signInAs: "Sign in as",
    registerAs: "Register as",
    patient: "Patient",
    dentist: "Dentist",
    admin: "Admin",

    fullName: "Full name",
    email: "Email",
    password: "Password",
    show: "Show password",
    hide: "Hide password",

    signIn: "Sign in",
    signingIn: "Signing in...",
    createAccount: "Create account",
    creating: "Creating account...",
    newTo: "New to Dentora?",
    register: "Register",
    haveAccount: "Have an account?",
    signInLink: "Sign in",

    whoTitle: "Who is the patient?",
    whoSub: "Choose so we can set up the right experience",
    adult: "Adult",
    adultDesc: "Appointments, records and X-ray screening",
    child: "Child",
    childDesc: "A fun, guided dental journey for kids",
    adultSoon: "Adult patient area — coming soon",
    childSoon: "Child journey — coming soon",
    back: "Back",

    "name.required": "Full name is required",
    "name.short": "Name must be at least 3 characters",
    "name.letters": "Name can only contain letters",
    "email.required": "Email is required",
    "email.invalid": "Enter a valid email, e.g. name@example.com",
    "password.required": "Password is required",
    "password.short": "Password must be at least 8 characters",
    "password.lower": "Add at least one lowercase letter",
    "password.upper": "Add at least one uppercase letter",
    "password.digit": "Add at least one number",

    "err.emailExists": "This email is already registered",
    "err.invalidCreds": "Incorrect email or password",
    "err.network": "Can't reach the server. Check your connection and try again",
    "err.generic": "Something went wrong, please try again",
  },
  // ===== العربي =====
  ar: {
    brand: "Dentora",
    heroTitle: "رعاية أسنان أذكى، من أول فحص لحد الابتسامة النهائية.",
    heroText: "المواعيد والسجلات وفحص الأشعة بمساعدة الذكاء الاصطناعي — وكله بمراجعة طبيب الأسنان.",
    aiMatch: "فحص بالذكاء الاصطناعي · تطابق 94%",
    copyright: "© 2026 Dentora · مشروع تخرج",

    welcome: "أهلاً بعودتك",
    createTitle: "أنشئ حسابك",
    signInAs: "سجّل الدخول كـ",
    registerAs: "سجّل كـ",
    patient: "مريض",
    dentist: "دكتور",
    admin: "أدمن",

    fullName: "الاسم بالكامل",
    email: "الإيميل",
    password: "الباسورد",
    show: "إظهار الباسورد",
    hide: "إخفاء الباسورد",

    signIn: "تسجيل الدخول",
    signingIn: "جاري الدخول...",
    createAccount: "إنشاء حساب",
    creating: "جاري إنشاء الحساب...",
    newTo: "جديد على Dentora؟",
    register: "سجّل الآن",
    haveAccount: "عندك حساب؟",
    signInLink: "سجّل دخول",

    whoTitle: "مين المريض؟",
    whoSub: "اختار عشان نجهّزلك التجربة المناسبة",
    adult: "كبير",
    adultDesc: "المواعيد والسجلات وفحص الأشعة",
    child: "طفل",
    childDesc: "رحلة ممتعة ومرشدة للأطفال عند الدكتور",
    adultSoon: "منطقة المريض الكبير — قريبًا",
    childSoon: "رحلة الطفل — قريبًا",
    back: "رجوع",

    "name.required": "الاسم مطلوب",
    "name.short": "الاسم لازم يكون 3 حروف على الأقل",
    "name.letters": "الاسم لازم يكون حروف بس من غير أرقام أو رموز",
    "email.required": "الإيميل مطلوب",
    "email.invalid": "اكتب إيميل صحيح، مثال: name@example.com",
    "password.required": "الباسورد مطلوب",
    "password.short": "الباسورد لازم يكون 8 حروف على الأقل",
    "password.lower": "لازم حرف إنجليزي صغير واحد على الأقل",
    "password.upper": "لازم حرف إنجليزي كبير واحد على الأقل",
    "password.digit": "لازم رقم واحد على الأقل",

    "err.emailExists": "الإيميل ده مسجل قبل كده",
    "err.invalidCreds": "الإيميل أو الباسورد غلط",
    "err.network": "مفيش اتصال بالسيرفر، اتأكد من النت وحاول تاني",
    "err.generic": "حصل خطأ، حاول تاني",
  },
};

// دمج نصوص صفحات المريض (i18n-patient.js) مع النصوص الأساسية
export const translations = {
  en: { ...base.en, ...patientEn, ...adminEn },
  ar: { ...base.ar, ...patientAr, ...adminAr },
};