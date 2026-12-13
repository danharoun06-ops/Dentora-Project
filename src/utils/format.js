// تنسيق الأرقام والتواريخ للعرض
export const fmtNumber = (n, locale = "en-US") => new Intl.NumberFormat(locale).format(n ?? 0);

// 18400 -> "$18.4k" ، 950 -> "$950"
export const fmtMoney = (amount = 0) =>
    amount >= 1000 ? `$${(amount / 1000).toFixed(1)}k` : `$${amount}`;

// 8.2 -> "+8.2%" ، -3 -> "-3%"
export const fmtPercent = (n) => `${n > 0 ? "+" : ""}${n}%`;

// تاريخ ووقت بلغة الواجهة (بيرجّع "" لو التاريخ مش صالح)
export const fmtDate = (value, locale = "en-US") => {
    const d = new Date(value);
    return isNaN(d) ? "" : d.toLocaleString(locale, { dateStyle: "medium", timeStyle: "short" });
};