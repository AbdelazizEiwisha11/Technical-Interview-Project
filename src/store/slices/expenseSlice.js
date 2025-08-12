import { createSlice } from "@reduxjs/toolkit"

const initialState = {
  expenses: [],
  filteredExpenses: [],
  currentPage: 1,
  itemsPerPage: 10,
  totalPages: 0,
  filter: "allTime",
  loading: false,
  error: null,
}

const expenseSlice = createSlice({
  name: "expenses",
  initialState,
  reducers: {
    addExpense: (state, action) => {
      const newExpense = {
        ...action.payload,
        id: Date.now().toString(),
        createdAt: new Date().toISOString(),
      }
      state.expenses.unshift(newExpense)
      localStorage.setItem("expenses", JSON.stringify(state.expenses))
      expenseSlice.caseReducers.applyFilter(state)
    },
    deleteExpense: (state, action) => {
      state.expenses = state.expenses.filter((expense) => expense.id !== action.payload)
      localStorage.setItem("expenses", JSON.stringify(state.expenses))
      expenseSlice.caseReducers.applyFilter(state)
    },
    setFilter: (state, action) => {
      state.filter = action.payload
      state.currentPage = 1
      expenseSlice.caseReducers.applyFilter(state)
    },
    applyFilter: (state) => {
      const now = new Date()
      let filtered = [...state.expenses]

      switch (state.filter) {
        case "thisMonth":
          filtered = state.expenses.filter((expense) => {
            const expenseDate = new Date(expense.date)
            return expenseDate.getMonth() === now.getMonth() && expenseDate.getFullYear() === now.getFullYear()
          })
          break
        case "lastSevenDays":
          const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
          filtered = state.expenses.filter((expense) => {
            const expenseDate = new Date(expense.date)
            return expenseDate >= sevenDaysAgo
          })
          break
        default:
          filtered = state.expenses
      }

      state.filteredExpenses = filtered
      state.totalPages = Math.ceil(filtered.length / state.itemsPerPage)
    },
    setCurrentPage: (state, action) => {
      state.currentPage = action.payload
    },
    loadExpensesFromStorage: (state) => {
      const expenses = localStorage.getItem("expenses")
      if (expenses) {
        state.expenses = JSON.parse(expenses)
        expenseSlice.caseReducers.applyFilter(state)
      }
    },
    setLoading: (state, action) => {
      state.loading = action.payload
    },
    setError: (state, action) => {
      state.error = action.payload
    },
  },
})

export const { addExpense, deleteExpense, setFilter, setCurrentPage, loadExpensesFromStorage, setLoading, setError } =
  expenseSlice.actions

export default expenseSlice.reducer
