import { createSlice, createAsyncThunk } from "@reduxjs/toolkit"
import { fetchExchangeRates } from "../../services/currencyService"

export const getExchangeRates = createAsyncThunk("currency/getExchangeRates", async (baseCurrency = "USD") => {
  const response = await fetchExchangeRates(baseCurrency)
  return response
})

const initialState = {
  rates: {},
  baseCurrency: "USD",
  supportedCurrencies: ["USD", "EUR", "GBP", "SAR", "AED", "EGP", "JPY"],
  loading: false,
  error: null,
  lastUpdated: null,
}

const currencySlice = createSlice({
  name: "currency",
  initialState,
  reducers: {
    setBaseCurrency: (state, action) => {
      state.baseCurrency = action.payload
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(getExchangeRates.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(getExchangeRates.fulfilled, (state, action) => {
        state.loading = false
        state.rates = action.payload.rates
        state.lastUpdated = action.payload.date
      })
      .addCase(getExchangeRates.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
  },
})

export const { setBaseCurrency } = currencySlice.actions
export default currencySlice.reducer
