import { describe, it, expect } from "vitest"
import { validateExpense } from "../utils/validation"

describe("Expense Validation", () => {
  it("should validate a correct expense", () => {
    const expense = {
      amount: 100,
      category: "food",
      date: new Date().toISOString(),
      currency: "USD",
    }

    const result = validateExpense(expense)
    expect(result.isValid).toBe(true)
    expect(Object.keys(result.errors)).toHaveLength(0)
  })

  it("should fail validation for missing amount", () => {
    const expense = {
      category: "food",
      date: new Date().toISOString(),
      currency: "USD",
    }

    const result = validateExpense(expense)
    expect(result.isValid).toBe(false)
    expect(result.errors.amount).toBeDefined()
  })

  it("should fail validation for zero amount", () => {
    const expense = {
      amount: 0,
      category: "food",
      date: new Date().toISOString(),
      currency: "USD",
    }

    const result = validateExpense(expense)
    expect(result.isValid).toBe(false)
    expect(result.errors.amount).toBeDefined()
  })
})
