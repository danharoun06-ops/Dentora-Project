// كل function بترجع "" لو تمام، أو مفتاح الرسالة (بيتترجم في الصفحة بـ t)
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const NAME_REGEX = /^[\p{L}\s'.-]+$/u; // حروف عربي وإنجليزي ومسافات ونقطة (Dr.) بس
export const validateName = (value) => {
  const name = value.trim();
  if (!name) return "name.required";
  if (name.length < 3) return "name.short";
  if (!NAME_REGEX.test(name)) return "name.letters";
  return "";
};

export const validateEmail = (value) => {
  const email = value.trim();
  if (!email) return "email.required";
  if (!EMAIL_REGEX.test(email)) return "email.invalid";
  return "";
};

export const validatePassword = (value) => {
  if (!value) return "password.required";
  if (value.length < 8) return "password.short";
  if (!/[a-z]/.test(value)) return "password.lower";
  if (!/[A-Z]/.test(value)) return "password.upper";
  if (!/\d/.test(value)) return "password.digit";
  return "";
};
