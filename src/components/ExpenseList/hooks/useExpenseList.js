import { useTranslation } from "react-i18next";
import { useDispatch, useSelector } from "react-redux";
import { confirmDialog } from "primereact/confirmdialog";
import { convertCurrency } from "../../../services/currencyService";

export const useExpenseList = ({ 
  expenses, 
  onDeleteExpense, 
  rates, 
  baseCurrency, 
  isMobile = false 
}) => {
  const dispatch = useDispatch();
  const { t } = useTranslation();
  const { itemsPerPage } = useSelector((state) => state.expenses);

  const getCategoryIcon = (category) => {
    const icons = {
      food: "pi pi-shopping-cart",
      transport: "pi pi-car",
      entertainment: "pi pi-star",
      shopping: "pi pi-shopping-bag",
      bills: "pi pi-home",
      health: "pi pi-heart",
      education: "pi pi-book",
      other: "pi pi-ellipsis-h",
    };
    return icons[category] || "pi pi-circle";
  };

  const getCategoryColor = (category) => {
    const colors = {
      food: "bg-orange-100 text-orange-600",
      transport: "bg-blue-100 text-blue-600",
      entertainment: "bg-purple-100 text-purple-600",
      shopping: "bg-pink-100 text-pink-600",
      bills: "bg-green-100 text-green-600",
      health: "bg-red-100 text-red-600",
      education: "bg-indigo-100 text-indigo-600",
      other: "bg-gray-100 text-gray-600",
    };
    return colors[category] || "bg-gray-100 text-gray-600";
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString(undefined, {
      month: "short",
      day: "numeric",
      ...(isMobile ? {} : { year: "numeric" }),
    });
  };

  const handleDelete = (expense) => {
    confirmDialog({
      message: t("deleteExpenseConfirmation"),
      header: t("deleteConfirmation"),
      icon: "pi pi-exclamation-triangle",
      accept: () => onDeleteExpense(expense.id),
      acceptClassName: "p-button-danger",
    });
  };

  const getConvertedAmount = (expense) => {
    return rates && expense.currency !== baseCurrency
      ? convertCurrency(expense.amount, expense.currency, baseCurrency, rates)
      : expense.amount;
  };

  const isEmptyList = !expenses || expenses.length === 0;

  return {
    t,
    dispatch,
    itemsPerPage,
    getCategoryIcon,
    getCategoryColor,
    formatDate,
    handleDelete,
    getConvertedAmount,
    isEmptyList
  };
};
