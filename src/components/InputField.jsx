"use client";

import { useState } from "react";
import { Eye, EyeOff } from "lucide-react";
import { useSettings } from "../context/SettingsContext";

export default function InputField({
  icon: Icon, name, type = "text", value, onChange, onBlur, error, placeholder, autoComplete,
}) {
  const { t } = useSettings();
  const [show, setShow] = useState(false);
  const isPassword = type === "password";

  return (
    <div className="mb-4">
      <div className="relative">
        <Icon size={20} className="pointer-events-none absolute start-4 top-1/2 -translate-y-1/2 text-slate-400" />

        <input
          name={name}
          type={isPassword && show ? "text" : type}
          value={value}
          onChange={onChange}
          onBlur={onBlur}
          placeholder={placeholder}
          aria-label={placeholder}
          aria-invalid={!!error}
          autoComplete={autoComplete}
          className={`h-14 w-full rounded-2xl border bg-white ps-12 text-base outline-none transition placeholder:text-slate-400 dark:bg-white/5 dark:text-white ${
            isPassword ? "pe-12" : "pe-4"
          } ${
            error
              ? "border-red-500 focus:border-red-500"
              : "border-slate-200 focus:border-primary dark:border-white/10"
          }`}
        />

        {isPassword && (
          <button
            type="button"
            onClick={() => setShow((s) => !s)}
            aria-label={show ? t("hide") : t("show")}
            className="absolute end-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
          >
            {show ? <EyeOff size={20} /> : <Eye size={20} />}
          </button>
        )}
      </div>

      {error && <p className="mt-1.5 ps-1 text-sm text-red-500">{error}</p>}
    </div>
  );
}
