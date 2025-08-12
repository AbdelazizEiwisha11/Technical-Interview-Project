"use client";

import { useLogin } from "./hook/useLogin";
import MobileLayout from "./components/MobileLayout";
import DesktopLayout from "./components/DesktopLayout";

const Login = () => {
  const {
    email,
    setEmail,
    password,
    setPassword,
    errors,
    loading,
    error,
    t,
    i18n,
    languages,
    handleLogin,
    changeLanguage,
    handleSocialLogin
  } = useLogin();

  // Common form props that will be used in both layouts
  const formProps = {
    email,
    setEmail,
    password,
    setPassword,
    errors,
    loading,
    error,
    handleLogin,
    t,
    i18n
  };

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col">
      <MobileLayout
        {...formProps}
        languages={languages}
        changeLanguage={changeLanguage}
        handleSocialLogin={handleSocialLogin}
      />
      <DesktopLayout
        {...formProps}
        languages={languages}
        changeLanguage={changeLanguage}
        handleSocialLogin={handleSocialLogin}
      />
    </div>
  );
};

export default Login;
