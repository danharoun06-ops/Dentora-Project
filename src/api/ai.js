/**
 * api/ai.js — كل اللي ليه علاقة بالذكاء الاصطناعي (تحليل الأشعة + المساعد).
 * NEXT_PUBLIC_REAL_AI=false  => نتايج وردود تجريبية
 * NEXT_PUBLIC_REAL_AI=true   => بيكلّم الـ AI الحقيقي على NEXT_PUBLIC_AI_URL
 */
import { api, AI_URL, REAL_AI, sleep } from "./client";

// ردود المساعد التجريبية (مفاتيح ترجمة)
function pickReply(text) {
    const l = text.toLowerCase();
    if (l.includes("cavit") || l.includes("تسوس")) return "botCavities";
    if (l.includes("whiten") || l.includes("تبييض")) return "botWhitening";
    return "botDefault";
}

/**
 * تحليل أشعة. POST /xrays (multipart: الحقل اسمه "xray")
 * الرد المتوقع: [{ tooth, severity: "monitor" | "review" | "clear", note }]
 * (أو { findings: [...] }). بترجّع null في الوضع التجريبي.
 */
export async function analyzeXray(file) {
    if (!REAL_AI || !file) {
        await sleep(1500);
        return null;
    }
    const fd = new FormData();
    fd.append("xray", file);
    const data = await api("/xrays", { method: "POST", body: fd, isForm: true, base: AI_URL });
    return Array.isArray(data) ? data : data.findings || [];
}

/**
 * المساعد الذكي. POST /assistant/chat { message }  =>  { reply }
 * بترجّع { text } (رد حقيقي) أو { key } (رد تجريبي مترجم).
 */
export async function askAssistant(message) {
    if (!REAL_AI) {
        await sleep(900);
        return { key: pickReply(message) };
    }
    const data = await api("/assistant/chat", { method: "POST", body: { message }, base: AI_URL });
    return { text: data.reply };
}