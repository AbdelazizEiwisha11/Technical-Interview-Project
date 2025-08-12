"use client"

import React, { useState, useEffect } from "react"
import { useDispatch, useSelector } from "react-redux"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router-dom"
import { InputNumber } from "primereact/inputnumber"
import { Calendar } from "primereact/calendar"
import { Dropdown } from "primereact/dropdown"
import { Button } from "primereact/button"
import { FileUpload } from "primereact/fileupload"
import { Toast } from "primereact/toast"
import { addExpense } from "../store/slices/expenseSlice"
import { getExchangeRates } from "../store/slices/currencySlice"
import { convertCurrency } from "../services/currencyService"

const AddExpenseScreen = () => {
  const [amount, setAmount] = useState(null)
  const [category, setCategory] = useState("")
  const [date, setDate] = useState(new Date())
  const [currency, setCurrency] = useState("USD")
  const [receipt, setReceipt] = useState(null)
  const [errors, setErrors] = useState({})
  const [loading, setLoading] = useState(false)

  const dispatch = useDispatch()
  const navigate = useNavigate()
  const { t } = useTranslation()
  const toast = React.useRef(null)

  const { rates, baseCurrency, supportedCurrencies } = useSelector((state) => state.currency)

  const categories = [
    { label: t("food"), value: "food", icon: "pi pi-shopping-cart", color: "bg-orange-100 text-orange-600" },
    { label: t("transport"), value: "transport", icon: "pi pi-car", color: "bg-blue-100 text-blue-600" },
    { label: t("entertainment"), value: "entertainment", icon: "pi pi-star", color: "bg-purple-100 text-purple-600" },
    { label: t("shopping"), value: "shopping", icon: "pi pi-shopping-bag", color: "bg-pink-100 text-pink-600" },
    { label: t("bills"), value: "bills", icon: "pi pi-home", color: "bg-green-100 text-green-600" },
    { label: t("health"), value: "health", icon: "pi pi-heart", color: "bg-red-100 text-red-600" },
    { label: t("education"), value: "education", icon: "pi pi-book", color: "bg-indigo-100 text-indigo-600" },
    { label: t("other"), value: "other", icon: "pi pi-ellipsis-h", color: "bg-gray-100 text-gray-600" },
  ]

  const currencyOptions = supportedCurrencies.map((curr) => ({
    label: curr,
    value: curr,
  }))

  useEffect(() => {
    if (!rates || Object.keys(rates).length === 0) {
      dispatch(getExchangeRates())
    }
  }, [dispatch, rates])

  const validateForm = () => {
    const newErrors = {}

    if (!amount || amount <= 0) {
      newErrors.amount = t("requiredField")
    }

    if (!category) {
      newErrors.category = t("requiredField")
    }

    if (!date) {
      newErrors.date = t("requiredField")
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleSave = async () => {
    if (!validateForm()) return

    setLoading(true)

    try {
      const convertedAmount = convertCurrency(amount, currency, baseCurrency, rates)

      const expense = {
        amount,
        originalAmount: amount,
        convertedAmount,
        currency,
        baseCurrency,
        category,
        date: date.toISOString(),
        receipt: receipt?.name || null,
        exchangeRate: currency !== baseCurrency ? rates[currency] : 1,
      }

      dispatch(addExpense(expense))

      toast.current?.show({
        severity: "success",
        summary: t("success"),
        detail: t("expenseAdded"),
        life: 3000,
      })

      setTimeout(() => {
        navigate("/dashboard")
      }, 1000)
    } catch (error) {
      toast.current?.show({
        severity: "error",
        summary: t("error"),
        detail: error.message,
        life: 3000,
      })
    } finally {
      setLoading(false)
    }
  }

  const handleCategorySelect = (categoryValue) => {
    setCategory(categoryValue)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <Toast ref={toast} />

      {/* Responsive Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center px-4 py-4 md:px-6 lg:px-8">
            <Button
              icon="pi pi-arrow-left"
              className="p-button-text p-button-rounded mr-3 md:hidden"
              onClick={() => navigate("/dashboard")}
            />
            <div className="hidden md:flex md:items-center md:space-x-4">
              <Button
                label={t("back")}
                icon="pi pi-arrow-left"
                className="p-button-text"
                onClick={() => navigate("/dashboard")}
              />
            </div>
            <h1 className="text-xl md:text-2xl font-semibold text-gray-900">{t("addExpense")}</h1>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-6 md:px-6 lg:px-8 md:py-8">
        <div className="md:grid md:grid-cols-12 md:gap-8">
          {/* Left Column - Form Fields */}
          <div className="md:col-span-8 space-y-6">
            <div className="bg-white rounded-lg shadow-sm p-6 space-y-6">
              {/* Amount and Currency */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">{t("amount")} *</label>
                <div className="flex items-center gap-4">
                  <InputNumber
                    value={amount}
                    onValueChange={(e) => setAmount(e.value)}
                    mode="decimal"
                    minFractionDigits={2}
                    maxFractionDigits={2}
                    className={`${errors.amount ? "p-invalid" : ""}`}
                    placeholder="0.00"
                    size="large"
                  />
                  <div>
                    <Dropdown
                      value={currency}
                      options={currencyOptions}
                      onChange={(e) => setCurrency(e.value)}
                      className="w-30 border-0 shadow-none"
                    />
                  </div>
                </div>
                {errors.amount && <small className="text-red-500">{errors.amount}</small>}
              </div>

              {/* Date */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">{t("date")} *</label>
                <Calendar
                  value={date}
                  onChange={(e) => setDate(e.value)}
                  dateFormat="mm/dd/yy"
                  className={`w-full ${errors.date ? "p-invalid" : ""}`}
                  maxDate={new Date()}
                  showIcon
                />
                {errors.date && <small className="text-red-500">{errors.date}</small>}
              </div>

              {/* Categories Dropdown */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">{t("category")} *</label>
                <Dropdown
                  value={category}
                  options={categories}
                  onChange={(e) => setCategory(e.value)}
                  placeholder={t("selectCategory")}
                  className={`w-full ${errors.category ? "p-invalid" : ""}`}
                  itemTemplate={(option) => (
                    <div className="flex items-center py-2">
                      <div className={`w-10 h-10 rounded-full flex items-center justify-center mr-3 ${option.color}`}>
                        <i className={option.icon}></i>
                      </div>
                      <span>{option.label}</span>
                    </div>
                  )}
                  valueTemplate={(option) =>
                    option ? (
                      <div className="flex items-center">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center mr-3 ${option.color}`}>
                          <i className={option.icon}></i>
                        </div>
                        <span>{option.label}</span>
                      </div>
                    ) : (
                      t("selectCategory")
                    )
                  }
                />
                {errors.category && <small className="text-red-500">{errors.category}</small>}
              </div>

              {/* Attach Receipt */}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-3">{t("uploadReceipt")}</label>
                <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                  <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-3">
                    <i className="pi pi-camera text-gray-400 text-xl"></i>
                  </div>
                  <FileUpload
                    mode="basic"
                    accept="image/*"
                    maxFileSize={5000000}
                    onSelect={(e) => setReceipt(e.files[0])}
                    onClear={() => setReceipt(null)}
                    chooseLabel="Add Receipt"
                    className="p-button-outlined"
                  />
                  {receipt && <div className="mt-2 text-sm text-gray-600">Selected: {receipt.name}</div>}
                </div>
              </div>

              {/* Conversion Preview */}
              {amount && currency !== baseCurrency && rates && rates[currency] && (
                <div className="bg-blue-50 p-4 rounded-lg">
                  <div className="text-sm text-blue-800">
                    <strong>Conversion Preview:</strong>
                    <br />
                    {amount} {currency} = {convertCurrency(amount, currency, baseCurrency, rates)} {baseCurrency}
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Right Column - Categories Grid */}
          <div className="md:col-span-4 mt-6 md:mt-0">
            <div className="bg-white rounded-lg shadow-sm p-6">
              <label className="block text-sm font-medium text-gray-700 mb-4">{t("quickCategories")}</label>
              <div className="grid grid-cols-2 gap-3">
                {categories.map((cat) => (
                  <button
                    key={cat.value}
                    type="button"
                    onClick={() => handleCategorySelect(cat.value)}
                    className={`flex flex-col items-center p-3 rounded-xl border-2 transition-all ${
                      category === cat.value
                        ? "border-blue-500 bg-blue-50"
                        : "border-gray-200 bg-white hover:border-gray-300"
                    }`}
                  >
                    <div className={`w-10 h-10 rounded-full flex items-center justify-center mb-2 ${cat.color}`}>
                      <i className={cat.icon}></i>
                    </div>
                    <span className="text-xs text-gray-600 text-center">{cat.label}</span>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Fixed Save Button - Responsive */}
      <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4 md:static md:mt-6">
        <div className="max-w-7xl mx-auto">
          <Button
            label={loading ? t("loading") : t("save")}
            className="w-full md:w-auto bg-blue-600 border-blue-600 text-white py-3 text-lg font-semibold"
            onClick={handleSave}
            loading={loading}
            size="large"
          />
        </div>
      </div>

      {/* Add padding to prevent content from being hidden behind save button on mobile */}
      <div className="h-20 md:h-0"></div>
    </div>
  )
}

export default AddExpenseScreen
