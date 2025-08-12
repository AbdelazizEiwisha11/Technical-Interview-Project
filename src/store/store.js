import { configureStore } from "@reduxjs/toolkit"
import authSlice from "./slices/authSlice"
import expenseSlice from "./slices/expenseSlice"
import currencySlice from "./slices/currencySlice"

export const store = configureStore({
  reducer: {
    auth: authSlice,
    expenses: expenseSlice,
    currency: currencySlice,
  },
})
