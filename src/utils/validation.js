export const validateExpense = (expense) => {
  const errors = {}

  if (!expense.amount || expense.amount <= 0) {
    errors.amount = "Amount is required and must be greater than 0"
  }

  if (!expense.category) {
    errors.category = "Category is required"
  }

  if (!expense.date) {
    errors.date = "Date is required"
  }

  if (!expense.currency) {
    errors.currency = "Currency is required"
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  }
}

export const validateEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
  return emailRegex.test(email)
}

export const validateRequired = (value, fieldName) => {
  if (!value || (typeof value === "string" && value.trim() === "")) {
    return `${fieldName} is required`
  }
  return null
}
