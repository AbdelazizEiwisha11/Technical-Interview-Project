"use client";

import { Button } from "primereact/button";
import { InputText } from "primereact/inputtext";
import { Password } from "primereact/password";

const LoginForm = ({
  email,
  setEmail,
  password,
  setPassword,
  errors,
  loading,
  error,
  handleLogin,
  t,
  i18n,
  variant = "mobile" // 'mobile' or 'desktop'
}) => {
  const isDesktop = variant === "desktop";

  return (
    <form onSubmit={handleLogin} className="space-y-6">
      {/* Email Field */}
      <div>
        <label
          className={`block text-sm font-medium mb-2 ${
            isDesktop ? "text-gray-700" : "text-gray-900"
          }`}
        >
          {t(isDesktop ? "emailAddress" : "email")}
        </label>
        <InputText
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t("enterEmail")}
          className={`w-full p-4 text-base rounded-lg ${
            isDesktop
              ? `border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 ${
                  errors.email ? "border-red-500" : ""
                }`
              : `border-0 bg-gray-50 ${errors.email ? "border-red-500" : ""}`
          }`}
          disabled={loading}
        />
        {errors.email && (
          <small className="text-red-500 mt-1 block">{errors.email}</small>
        )}
      </div>

      {/* Password Field */}
      <div>
        <label
          className={`block text-sm font-medium mb-2 ${
            isDesktop ? "text-gray-700" : "text-gray-900"
          }`}
        >
          {t("password")}
        </label>
        <Password
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder={isDesktop ? t("enterPassword") : "••••••••••••"}
          className={`w-full ${
            isDesktop ? "" : "password-input-mobile"
          } ${errors.password ? "border-red-500" : ""}`}
          inputClassName={`w-full p-4 text-base rounded-lg ${
            isDesktop
              ? "border border-gray-300 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              : "border-0 bg-gray-50"
          }`}
          panelClassName={`w-full ${i18n.language === "ar" ? "p-panel-rtl" : ""}`}
          feedback={false}
          toggleMask
          disabled={loading}
        />
        {errors.password && (
          <small className="text-red-500 mt-1 block">{errors.password}</small>
        )}

        {/* Forgot Password */}
        <div className="text-right mt-2">
          <button
            type="button"
            className={`text-sm ${
              isDesktop
                ? "text-blue-600 hover:text-blue-700 font-medium"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            {t("forgotPassword")}
          </button>
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <div
          className={`text-red-500 text-sm text-center bg-red-50 p-3 rounded-lg ${
            isDesktop ? "border border-red-200" : ""
          }`}
        >
          {error}
        </div>
      )}

      {/* Login Button */}
      <Button
        type="submit"
        label={loading ? t(isDesktop ? "signingIn" : "loading") : t("loginButton")}
        className={`w-full bg-blue-600 hover:bg-blue-700 border-blue-600 text-white py-4 text-base font-semibold rounded-lg ${
          isDesktop ? "transition-colors" : ""
        }`}
        loading={loading}
        disabled={loading}
      />
    </form>
  );
};

export default LoginForm;
