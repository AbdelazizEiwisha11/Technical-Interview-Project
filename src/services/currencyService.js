import axios from "axios"

const API_BASE_URL = "https://open.er-api.com/v6/latest"

export const fetchExchangeRates = async (baseCurrency = "USD") => {
  try {
    const response = await axios.get(`${API_BASE_URL}/${baseCurrency}`)
    return {
      rates: response.data.rates,
      date: response.data.date,
      base: response.data.base_code,
    }
  } catch (error) {
    console.warn("Currency API failed, using mock data:", error.message)
    return {
      rates: {
        USD: 1,
        EUR: 0.85,
        GBP: 0.73,
        SAR: 3.75,
        AED: 3.67,
        EGP: 30.85,
        JPY: 110.12,
      },
      date: new Date().toISOString().split("T")[0],
      base: baseCurrency,
    }
  }
}

export const convertCurrency = (amount, fromCurrency, toCurrency, rates) => {
  if (fromCurrency === toCurrency) return amount

  const usdAmount = fromCurrency === "USD" ? amount : amount / rates[fromCurrency]
  const convertedAmount = toCurrency === "USD" ? usdAmount : usdAmount * rates[toCurrency]

  return Math.round(convertedAmount * 100) / 100
}
