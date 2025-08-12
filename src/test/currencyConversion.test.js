import { describe, it, expect } from "vitest"
import { convertCurrency } from "../services/currencyService"

describe("Currency Conversion", () => {
  const mockRates = {
    USD: 1,
    EUR: 0.85,
    GBP: 0.73,
    SAR: 3.75,
  }

  it("should convert USD to EUR correctly", () => {
    const result = convertCurrency(100, "USD", "EUR", mockRates)
    expect(result).toBe(85)
  })

  it("should convert EUR to USD correctly", () => {
    const result = convertCurrency(85, "EUR", "USD", mockRates)
    expect(result).toBe(100)
  })

  it("should return same amount for same currency", () => {
    const result = convertCurrency(100, "USD", "USD", mockRates)
    expect(result).toBe(100)
  })
})
