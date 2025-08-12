"use client"

import { useEffect } from "react"
import { Routes, Route, Navigate } from "react-router-dom"
import { useSelector, useDispatch } from "react-redux"
import { useTranslation } from "react-i18next"
import { PrimeReactProvider } from "primereact/api"
import AddExpenseScreen from "./components/AddExpense"
import { loadUserFromStorage } from "./store/slices/authSlice"
import { loadExpensesFromStorage } from "./store/slices/expenseSlice"
import Login from "./pages/login/login"
import Dashboard from "./pages/dashboard/dashboard"


function App() {
  const { isAuthenticated } = useSelector((state) => state.auth)
  const dispatch = useDispatch()
  const { i18n } = useTranslation()

  useEffect(() => {
    dispatch(loadUserFromStorage())
    dispatch(loadExpensesFromStorage())
  }, [dispatch])

  useEffect(() => {
    document.dir = i18n.language === "ar" ? "rtl" : "ltr"
  }, [i18n.language])

  return (
    <PrimeReactProvider value={{ ripple: true, locale: i18n.language, inputStyle: 'filled', dir: i18n.language === 'ar' ? 'rtl' : 'ltr' }}>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/login" element={!isAuthenticated ? <Login /> : <Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={isAuthenticated ? <Dashboard /> : <Navigate to="/login" />} />
          <Route path="/add-expense" element={isAuthenticated ? <AddExpenseScreen /> : <Navigate to="/login" />} />
          <Route path="/" element={<Navigate to={isAuthenticated ? "/dashboard" : "/login"} />} />
        </Routes>
      </div>
    </PrimeReactProvider>
  )
}

export default App
