import { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router-dom";
import { setFilter, deleteExpense } from "../../../store/slices/expenseSlice";
import { getExchangeRates } from "../../../store/slices/currencySlice";
import { logout } from "../../../store/slices/authSlice";
import { convertCurrency } from "../../../services/currencyService";

export const useDashboard = () => {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { t, i18n } = useTranslation();

  // Load more functionality
  const [displayCount, setDisplayCount] = useState(10);
  const ITEMS_PER_LOAD = 10;

  const { user } = useSelector((state) => state.auth);
  const { filteredExpenses, filter, loading } = useSelector((state) => state.expenses);
  const { rates, baseCurrency, loading: currencyLoading } = useSelector(
    (state) => state.currency
  );

  const filterOptions = [
    { label: t("allTime"), value: "allTime" },
    { label: t("thisMonth"), value: "thisMonth" },
    { label: t("lastSevenDays"), value: "lastSevenDays" },
  ];

  const languages = [
    { label: t("en"), value: "en" },
    { label: t("ar"), value: "ar" },
  ];

  useEffect(() => {
    dispatch(getExchangeRates());
  }, [dispatch]);

  const calculateTotals = () => {
    if (!filteredExpenses.length || !rates || Object.keys(rates).length === 0) {
      return { totalExpenses: 0, totalIncome: 0, totalBalance: 0 };
    }

    const totalExpenses = filteredExpenses.reduce((sum, expense) => {
      const convertedAmount = convertCurrency(
        expense.amount,
        expense.currency,
        baseCurrency,
        rates
      );
      return sum + convertedAmount;
    }, 0);

    const totalIncome = totalExpenses * 1.5;
    const totalBalance = totalIncome - totalExpenses;

    return {
      totalExpenses: Math.round(totalExpenses * 100) / 100,
      totalIncome: Math.round(totalIncome * 100) / 100,
      totalBalance: Math.round(totalBalance * 100) / 100,
    };
  };

  const handleFilterChange = (e) => {
    dispatch(setFilter(e.value));
    setDisplayCount(ITEMS_PER_LOAD); // Reset to initial count when filter changes
  };

  const handleLoadMore = () => {
    setDisplayCount(prevCount => prevCount + ITEMS_PER_LOAD);
  };

  const changeLanguage = (e) => {
    i18n.changeLanguage(e.value);
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  const handleDeleteExpense = (expenseId) => {
    dispatch(deleteExpense(expenseId));
  };

  const totals = calculateTotals();

  // Get the current slice of expenses to display
  const displayedExpenses = filteredExpenses.slice(0, displayCount);
  const hasMoreItems = filteredExpenses.length > displayCount;

  return {
    user,
    loading,
    currencyLoading,
    filteredExpenses: displayedExpenses,
    filter,
    rates,
    baseCurrency,
    filterOptions,
    languages,
    t,
    i18n,
    navigate,
    ...totals,
    hasMoreItems,
    handleLoadMore,
    handleFilterChange,
    changeLanguage,
    handleLogout,
    handleDeleteExpense,
  };
};
