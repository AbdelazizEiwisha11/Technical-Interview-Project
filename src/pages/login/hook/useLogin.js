import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useTranslation } from "react-i18next";
import {
  loginStart,
  loginSuccess,
  loginFailure,
} from "../../../store/slices/authSlice";

export const useLogin = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errors, setErrors] = useState({});

  const dispatch = useDispatch();
  const { loading, error } = useSelector((state) => state.auth);
  const { t, i18n } = useTranslation();

  const languages = [
    { label: t("en"), value: "en" },
    { label: t("ar"), value: "ar" },
  ];

  const validateForm = () => {
    const newErrors = {};

    if (!email) {
      newErrors.email = t("requiredField");
    } else if (!/\S+@\S+\.\S+/.test(email)) {
      newErrors.email = t("invalidEmail");
    }

    if (!password) {
      newErrors.password = t("requiredField");
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleLogin = async (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    dispatch(loginStart());

    setTimeout(() => {
      if (email && password) {
        const user = {
          id: "1",
          email,
          name: email.split("@")[0],
          profileImage: "/placeholder.svg?height=40&width=40",
        };
        dispatch(loginSuccess(user));
      } else {
        dispatch(loginFailure(t("loginError")));
      }
    }, 1000);
  };

  const changeLanguage = (e) => {
    i18n.changeLanguage(e.value);
  };

  const handleSocialLogin = (provider) => {
    // Handle social login logic here
    console.log(`Login with ${provider}`);
  };

  return {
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
  };
};
