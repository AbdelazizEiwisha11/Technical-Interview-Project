"use client"

import { Button } from "primereact/button"
import { Badge } from "primereact/badge"
import { ConfirmDialog } from "primereact/confirmdialog"
import { useExpenseList } from "./hooks/useExpenseList"
import { usePagination } from "../../hooks/usePagination"

const ExpenseList = ({ 
  expenses, 
  onDeleteExpense, 
  rates, 
  baseCurrency, 
  isMobile = false,
  hasMoreItems,
  onLoadMore
}) => {
  const {
    t,
    getCategoryIcon,
    getCategoryColor,
    formatDate,
    handleDelete: confirmDelete,
    getConvertedAmount,
    isEmptyList
  } = useExpenseList({
    expenses,
    onDeleteExpense,
    rates,
    baseCurrency,
    isMobile
  })

  const itemTemplate = (expense) => {
    const convertedAmount = getConvertedAmount(expense)

    if (isMobile) {
      return (
        <div className="bg-white rounded-xl p-4 mb-3 shadow-sm border border-gray-100">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div
                className={`w-12 h-12 rounded-full flex items-center justify-center ${getCategoryColor(expense.category)}`}
              >
                <i className={getCategoryIcon(expense.category)}></i>
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 capitalize">{t(expense.category)}</h3>
                <p className="text-sm text-gray-500">{formatDate(expense.date)}</p>
              </div>
            </div>

            <div className="text-right">
              <div className="font-semibold text-lg text-gray-900">
                -{baseCurrency} {convertedAmount?.toFixed(2)}
              </div>
              {expense.receipt && (
                <div className="flex justify-end mt-1">
                  <i className="pi pi-paperclip text-gray-400 text-xs"></i>
                </div>
              )}
            </div>
          </div>
        </div>
      )
    }

    // Desktop version (existing code)
    return (
      <div className="expense-card">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4 space-x-4">
            <div className={`p-3 rounded-full ${getCategoryColor(expense.category)}`}>
              <i className={getCategoryIcon(expense.category)}></i>
            </div>
            <div>
              <h3 className="font-semibold text-gray-900 capitalize">{t(expense.category)}</h3>
              <p className="text-sm text-gray-500">{formatDate(expense.date)}</p>
              {expense.currency !== baseCurrency && (
                <p className="text-xs text-gray-400">
                  Original: {expense.amount} {expense.currency}
                </p>
              )}
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <div className="text-right">
              <div className="font-semibold text-lg text-gray-900">
                {baseCurrency} {convertedAmount?.toFixed(2)}
              </div>
              {expense.receipt && <Badge value="Receipt" className="mt-1" />}
            </div>
            <Button
              icon="pi pi-trash"
              className="p-button-danger p-button-text p-button-sm"
              onClick={() => confirmDelete(expense)}
              tooltip={t("delete")}
            />
          </div>
        </div>
      </div>
    )
  }

  if (isEmptyList) {
    return (
      <div className="text-center py-12">
        <i className="pi pi-inbox text-4xl text-gray-400 mb-4"></i>
        <p className="text-gray-500 text-lg">{t("noExpenses")}</p>
      </div>
    )
  }

  const ITEMS_PER_PAGE = 10; // Default number of items per page for desktop view
  
  // Initialize pagination hook
  const { 
    currentPage: page, 
    totalPages, 
    paginatedItems,
    nextPage,
    previousPage,
    goToPage
  } = usePagination(expenses, isMobile ? 5 : ITEMS_PER_PAGE);

  const onPageChange = (event) => {
    goToPage(event.page + 1);
  };

  if (isMobile) {
    return (
      <>
        <ConfirmDialog />
        <div className="space-y-0">
          {expenses.map((expense) => (
            <div key={expense.id} className="fade-in">{itemTemplate(expense)}</div>
          ))}
        </div>
        
        {/* Load More Button */}
        {hasMoreItems && (
          <div className="mt-4 text-center">
            <Button
              label={t("loadMore")}
              icon="pi pi-chevron-down"
              className="p-button-text p-button-sm text-blue-600"
              onClick={onLoadMore}
            />
          </div>
        )}
      </>
    )
  }

    // Desktop version with Load More
  return (
    <>
      <ConfirmDialog />
      <div className="space-y-4">
        {expenses.map((expense) => (
          <div key={expense.id} className="fade-in">{itemTemplate(expense)}</div>
        ))}
        
        {/* Load More Button */}
        {hasMoreItems && (
          <div className="mt-6 text-center">
            <Button
              label={t("loadMore")}
              icon="pi pi-chevron-down"
              className="p-button-outlined p-button-sm"
              onClick={onLoadMore}
            />
          </div>
        )}
      </div>
    </>
  )
}

export default ExpenseList
