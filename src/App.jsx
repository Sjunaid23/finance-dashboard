import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { useState, useEffect } from "react";

import Sidebar from "./components/Sidebar";
import Overview from "./components/Overview";
import Transactions from "./components/Transactions";
import Analytics from "./components/Analytics";
import Accounts from "./components/Accounts";
import Budget from "./components/Budget";
import Wallet from "./components/Wallet";
import Profile from "./components/Profile";
import menuIcon from "./assets/menu.svg";

function App() {
  const [darkMode, setDarkMode] = useState(true);
  const [showSidebar, setShowSidebar] = useState(false);

  const [transactions, setTransactions] = useState(() => {
    const savedTransactions = localStorage.getItem("transactions");
    return savedTransactions ? JSON.parse(savedTransactions) : [];
  });

  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const [accounts, setAccounts] = useState(() => {
    const savedAccounts = localStorage.getItem("accounts");

    return savedAccounts
      ? JSON.parse(savedAccounts)
      : [
          { name: "Savings Account", type: "Bank Account", balance: 3000 },
          { name: "Cash in Hand", type: "Cash", balance: 1000 },
          { name: "Credit Card", type: "Credit Card", balance: 33000 },
        ];
  });
  useEffect(() => {
    localStorage.setItem("accounts", JSON.stringify(accounts));
  }, [accounts]);

  const [budgets, setBudgets] = useState(() => {
    const savedBudgets = localStorage.getItem("budgets");
    return savedBudgets ? JSON.parse(savedBudgets) : [];
  });

  useEffect(() => {
    localStorage.setItem("budgets", JSON.stringify(budgets));
  }, [budgets]);

  return (
    <BrowserRouter>
      <div className={`app flex ${darkMode ? "dark-theme" : "light-theme"}`}>
        {showSidebar && (
          <div
            className="sidebar-overlay"
            onClick={() => setShowSidebar(false)}
          ></div>
        )}
        <Sidebar
          darkMode={darkMode}
          setDarkMode={setDarkMode}
          showSidebar={showSidebar}
          setShowSidebar={setShowSidebar}
        />
        <main className="main-content">
          <button
            className="menu-btn"
            onClick={() => setShowSidebar(true)}
            aria-label="Open menu"
          >
            <img src={menuIcon} alt="" />
          </button>
          <Routes>
            <Route
              path="/"
              element={
                <Overview
                  transactions={transactions}
                  budgets={budgets}
                  accounts={accounts}
                />
              }
            />
            <Route
              path="transactions"
              element={
                <Transactions
                  transactions={transactions}
                  setTransactions={setTransactions}
                  accounts={accounts}
                  setAccounts={setAccounts}
                />
              }
            />
            <Route
              path="analytics"
              element={<Analytics transactions={transactions} />}
            />
            <Route
              path="accounts"
              element={
                <Accounts
                  accounts={accounts}
                  setAccounts={setAccounts}
                  transactions={transactions}
                />
              }
            />
            <Route
              path="budget"
              element={
                <Budget
                  transactions={transactions}
                  budgets={budgets}
                  setBudgets={setBudgets}
                />
              }
            />
            <Route
              path="wallet"
              element={
                <Wallet transactions={transactions} accounts={accounts} />
              }
            />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  );
}

export default App;
