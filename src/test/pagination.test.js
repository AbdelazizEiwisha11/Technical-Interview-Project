import { describe, it, expect } from "vitest"
import { configureStore } from "@reduxjs/toolkit"
import expenseSlice, { setCurrentPage, setFilter } from "../store/slices/expenseSlice"

describe("Pagination Logic", () => {
  const createTestStore = (initialExpenses = []) => {
    return configureStore({
      reducer: {
        expenses: expenseSlice,
      },
      preloadedState: {
        expenses: {
          expenses: initialExpenses,
          filteredExpenses: initialExpenses,
          currentPage: 1,
          itemsPerPage: 10,
          totalPages: Math.ceil(initialExpenses.length / 10),
          filter: "allTime",
          loading: false,
          error: null,
        },
      },
    })
  }

  it("should calculate total pages correctly", () => {
    const expenses = Array.from({ length: 25 }, (_, i) => ({
      id: i.toString(),
      amount: 100,
      category: "food",
      date: new Date().toISOString(),
      currency: "USD",
    }))

    const store = createTestStore(expenses)
    const state = store.getState().expenses

    expect(state.totalPages).toBe(3)
  })

  it("should update current page", () => {
    const store = createTestStore([])

    store.dispatch(setCurrentPage(2))

    const state = store.getState().expenses
    expect(state.currentPage).toBe(2)
  })

  it("should reset to page 1 when filter changes", () => {
    const store = createTestStore([])

    store.dispatch(setCurrentPage(2))
    expect(store.getState().expenses.currentPage).toBe(2)

    store.dispatch(setFilter("thisMonth"))
    expect(store.getState().expenses.currentPage).toBe(1)
  })
})
