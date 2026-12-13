"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { User, Mail, Lock } from "lucide-react";
import AuthLayout from "../../components/AuthLayout";
import RoleTabs from "../../components/RoleTabs";
import InputField from "../../components/InputField";
import { useSettings } from "../../context/SettingsContext";
import { registerUser } from "../../api/auth";
import { saveSession, homeFor } from "../../api/session";
import { validateName, validateEmail, validatePassword } from "../../utils/validators";

export default function Register() {
  const { t, role, setRole } = useSettings();
  const router = useRouter();

  const [values, setValues] = useState({ name: "", email: "", password: "" });
  const [touched, setTouched] = useState({});
  const [serverErrors, setServerErrors] = useState({});
  const [loading, setLoading] = useState(false);


  // Checks all input fields and returns validation error keys
  // An empty string means the field is valid
  const errors = {
    name: validateName(values.name),
    email: validateEmail(values.email),
    password: validatePassword(values.password),
  };

  // Shows the server error first if it exists.
  const showError = (f) =>
    serverErrors[f] || (touched[f] && errors[f] ? t(errors[f]) : "");
  // Updates the input value and clears old server errors
  const handleChange = (e) => {
    const { name, value } = e.target;
    setValues((p) => ({ ...p, [name]: value }));
    setServerErrors({});
  };
  // Marks the field as touched when the user leaves it
  const handleBlur = (e) => setTouched((p) => ({ ...p, [e.target.name]: true }));

  const handleSubmit = async (e) => {
    e.preventDefault();// Prevents the page from reloading when submitting the form
    setTouched({ name: true, email: true, password: true });// Shows all validation errors
    if (Object.values(errors).some(Boolean)) return;// Stops if any field has an error

    setLoading(true);
    try {
      // Removes extra spaces from the name and email.
      // Converts the email to lowercase before sending it.
      const data = await registerUser({
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
        password: values.password,
        role,
      });
      const finalRole = await saveSession(data, role, {
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
      });
      router.push(finalRole === "patient" ? "/patient-type" : homeFor(finalRole));
    } catch (err) {
      // Handles different errors returned from api/auth.js
      if (err.network) setServerErrors({ general: t("err.network") });
      else if (err.status === 409) setServerErrors({ email: t("err.emailExists") });
      else setServerErrors({ general: err.message || t("err.generic") });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout showAside>

      <form onSubmit={handleSubmit} noValidate>
        <h1 className="text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white">
          {t("createTitle")}
        </h1>
        <p className="mb-3 mt-6 text-slate-500 dark:text-slate-400">{t("registerAs")}</p>

        <div className="mb-5">
          <RoleTabs value={role} onChange={setRole} />
        </div>

        {serverErrors.general && (
          <div className="mb-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600 dark:bg-red-500/10 dark:text-red-400">
            {serverErrors.general}
          </div>
        )}
        <InputField icon={User} name="name" value={values.name} autoComplete="name"
          placeholder={t("fullName")} onChange={handleChange} onBlur={handleBlur} error={showError("name")} />
        <InputField icon={Mail} name="email" type="email" value={values.email} autoComplete="email"
          placeholder={t("email")} onChange={handleChange} onBlur={handleBlur} error={showError("email")} />
        <InputField icon={Lock} name="password" type="password" value={values.password} autoComplete="new-password"
          placeholder={t("password")} onChange={handleChange} onBlur={handleBlur} error={showError("password")} />

        <button
          disabled={loading}
          className="mt-2 h-14 w-full rounded-2xl bg-primary font-bold text-white shadow-lg shadow-primary/30 transition hover:bg-primary-dark disabled:cursor-not-allowed disabled:opacity-60"
        >
          {loading ? t("creating") : t("createAccount")}
        </button>

        <p className="mt-5 text-center text-slate-500 dark:text-slate-400">
          {t("haveAccount")}{" "}
          <Link href="/login" className="font-bold text-primary">{t("signInLink")}</Link>
        </p>
      </form>
    </AuthLayout>
  );
}