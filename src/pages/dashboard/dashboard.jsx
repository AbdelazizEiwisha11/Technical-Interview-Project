"use client";

import { Button } from "primereact/button";
import { Dropdown } from "primereact/dropdown";
import { Avatar } from "primereact/avatar";
import { ProgressSpinner } from "primereact/progressspinner";
import { useDashboard } from "./hook/useDashboard";
import ExpenseList from "../../components/ExpenseList/ExpenseList";

const Dashboard = () => {
  const {
    user,
    loading,
    currencyLoading,
    filteredExpenses,
    filter,
    rates,
    baseCurrency,
    filterOptions,
    languages,
    t,
    i18n,
    navigate,
    totalExpenses,
    totalIncome,
    totalBalance,
    hasMoreItems,
    handleLoadMore,
    handleFilterChange,
    changeLanguage,
    handleLogout,
    handleDeleteExpense,
  } = useDashboard();

  if (loading || currencyLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <ProgressSpinner />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header - Responsive for both Mobile and Desktop */}
      <div className="bg-blue-600 text-white px-4 lg:px-8 py-6 rounded-b-3xl lg:rounded-none">
        <div className="max-w-7xl mx-auto">
          <div className="flex justify-between items-center mb-6">
            <div className="flex items-center space-x-3">
              <Avatar
                image={user?.profileImage}
                size="large"
                shape="circle"
                className="bg-white text-blue-600"
                label={user?.name?.charAt(0).toUpperCase()}
              />
              <div>
                <p className="text-sm opacity-90">{t("goodMorning")}</p>
                <h1 className="text-lg lg:text-xl font-semibold">{user?.name}</h1>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Dropdown
                value={i18n.language}
                options={languages}
                onChange={changeLanguage}
                className="w-30 text-xs lg:text-sm"
                panelClassName="text-xs lg:text-sm"
              />
              <Button
                icon="pi pi-user"
                className="p-button-text text-white hidden lg:flex"
                onClick={handleLogout}
                tooltip={t("logout")}
                tooltipOptions={{ position: 'bottom' }}
              />
            </div>
          </div>

          <div className="lg:flex lg:space-x-6 lg:gap-4 lg:items-stretch">
            {/* Total Balance Card */}
            <div className="bg-white bg-opacity-20 backdrop-blur-sm rounded-2xl p-6 mb-4 lg:mb-0 lg:flex-1">
              <p className="text-sm lg:text-base opacity-90 mb-2">{t("totalBalance")}</p>
              <h2 className="text-3xl lg:text-4xl font-bold">
                {baseCurrency} {totalBalance.toLocaleString()}
              </h2>
            </div>

            {/* Income and Expenses Cards */}
            <div className="grid grid-cols-2 gap-4 lg:flex lg:space-x-4 lg:flex-1">
              <div className="bg-white bg-opacity-15 backdrop-blur-sm rounded-xl p-4 lg:flex-1">
                <div className="flex items-center mb-2">
                  <i className="pi pi-arrow-down text-green-400 mr-2"></i>
                  <span className="text-sm lg:text-base opacity-90">{t("totalIncome")}</span>
                </div>
                <p className="text-xl lg:text-2xl font-semibold">
                  {baseCurrency} {totalIncome.toLocaleString()}
                </p>
              </div>

              <div className="bg-white bg-opacity-15 backdrop-blur-sm rounded-xl p-4 lg:flex-1">
                <div className="flex items-center mb-2">
                  <i className="pi pi-arrow-up text-red-400 mr-2"></i>
                  <span className="text-sm lg:text-base opacity-90">{t("totalExpenses")}</span>
                </div>
                <p className="text-xl lg:text-2xl font-semibold">
                  {baseCurrency} {totalExpenses.toLocaleString()}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="max-w-7xl mx-auto px-4 lg:px-8 py-6">
        <div className="lg:flex lg:space-x-8">
          {/* Left Sidebar - Desktop Only */}
          <div className="hidden lg:block lg:w-64 space-y-4">
            <Button
              icon="pi pi-home"
              label={t("dashboard")}
              className="p-button-text w-full justify-start text-blue-600"
              onClick={() => navigate("/dashboard")}
            />
            <Button
              icon="pi pi-chart-bar"
              label={t("statistics")}
              className="p-button-text w-full justify-start text-gray-600"
            />
            <Button
              icon="pi pi-folder"
              label={t("reports")}
              className="p-button-text w-full justify-start text-gray-600"
            />
            <Button
              icon="pi pi-plus"
              label={t("addExpense")}
              className="p-button-outlined w-full justify-center mt-4"
              onClick={() => navigate("/add-expense")}

            />
          </div>

          {/* Main Content */}
          <div className="lg:flex-1">
            {/* <div className="flex justify-between items-center mb-4 lg:hidden">
              <h3 className="text-lg lg:text-xl font-semibold text-gray-900">
                {t("recentExpenses")}
              </h3>
              <Button
                label={t("seeAll")}
                className="p-button-text p-button-sm text-blue-600"
                onClick={() => {
                }}
              />
            </div> */}

            <div className="mb-4">
              <Dropdown
                value={filter}
                options={filterOptions}
                onChange={handleFilterChange}
                className="w-full lg:w-64"
                placeholder={t("filterExpenses")}
              />
            </div>

            <ExpenseList
              expenses={filteredExpenses}
              onDeleteExpense={handleDeleteExpense}
              rates={rates}
              baseCurrency={baseCurrency}
              isMobile={false}
              hasMoreItems={hasMoreItems}
              onLoadMore={handleLoadMore}
            />
          </div>
        </div>
      </div>

      {/* Bottom Navigation - Mobile Only */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-4 py-2">
        <div className="flex justify-around items-center">
          <Button
            icon="pi pi-home"
            className="p-button-text text-blue-600"
            onClick={() => navigate("/dashboard")}
          />
          <Button
            icon="pi pi-chart-bar"
            className="p-button-text text-gray-400"
          />
          <Button
            icon="pi pi-plus"
            className="p-button-rounded bg-blue-600 text-white w-12 h-12"
            onClick={() => navigate("/add-expense")}
          />
          <Button 
            icon="pi pi-folder" 
            className="p-button-text text-gray-400" 
          />
          <Button
            icon="pi pi-user"
            className="p-button-text text-gray-400"
            onClick={handleLogout}
          />
        </div>
      </div>

      {/* Add padding to prevent content from being hidden behind bottom nav - Mobile Only */}
      <div className="h-20 lg:h-0"></div>
    </div>
  );
};

export default Dashboard;
