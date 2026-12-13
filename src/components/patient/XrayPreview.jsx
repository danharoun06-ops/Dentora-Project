/**
 * components/patient/XrayPreview.jsx — رسمة أشعة تجريبية (صفين أسنان + دواير ملوّنة).
 * بتتستخدم في الداشبورد وفي "Use sample X-ray". لما الأشعة الحقيقية تتخزّن
 * بدّلها بـ <img src={url} />.
 */
export default function XrayPreview({ className = "" }) {
    const xs = Array.from({ length: 16 }, (_, i) => 22 + i * 28); // مكان كل سنّة أفقيًا
    return (
        <svg viewBox="0 0 480 220" className={className} role="img" aria-label="X-ray preview">
            <defs>
                <linearGradient id="xrayBg" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0" stopColor="#334155" />
                    <stop offset="1" stopColor="#020617" />
                </linearGradient>
            </defs>
            <rect width="480" height="220" fill="url(#xrayBg)" />
            {xs.map((x) => (
                <rect key={`t${x}`} x={x} y="46" width="20" height="50" rx="7" fill="#e2e8f0" opacity="0.92" />
            ))}
            {xs.map((x) => (
                <rect key={`b${x}`} x={x} y="124" width="20" height="50" rx="7" fill="#e2e8f0" opacity="0.92" />
            ))}
            <line x1="10" y1="110" x2="470" y2="110" stroke="#94a3b8" strokeDasharray="4 4" opacity="0.5" />
            {/* دواير الفحص: أخضر = ملاحظة بسيطة، أصفر = محتاج متابعة */}
            <circle cx="88" cy="71" r="16" fill="none" stroke="#2dd4bf" strokeWidth="2" />
            <circle cx="368" cy="71" r="16" fill="none" stroke="#2dd4bf" strokeWidth="2" />
            <circle cx="284" cy="149" r="16" fill="none" stroke="#fbbf24" strokeWidth="2" />
        </svg>
    );
}
