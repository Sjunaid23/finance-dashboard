import { useState } from "react";

function Overview({ transactions, budgets, accounts }) {
  const [selectedMonth, setSelectedMonth] = useState(() => {
    const today = new Date();
    const year = today.getFullYear();
    const month = String(today.getMonth() + 1).padStart(2, "0");

    return `${year}-${month}`;
  });

  const monthlyTransactions = transactions.filter((item) =>
    item.date?.startsWith(selectedMonth),
  );

  const totalIncome = monthlyTransactions
    .filter((item) => item.type === "income")
    .reduce((total, item) => total + Number(item.amount), 0);

  const totalExpense = monthlyTransactions
    .filter((item) => item.type === "expenses")
    .reduce((total, item) => total + Number(item.amount), 0);

  const totalBalance = accounts.reduce(
    (total, account) => total + Number(account.balance),
    0,
  );
  const recentTransaction = [...monthlyTransactions]
    .sort((a, b) => new Date(b.date) - new Date(a.date))
    .slice(0, 6);

  const spendingOverview = monthlyTransactions.filter(
    (transaction) => transaction.type === "expenses",
  );

  const categorySpending = spendingOverview.reduce((acc, transaction) => {
    const category = transaction.category;
    acc[category] = (acc[category] || 0) + Number(transaction.amount);
    return acc;
  }, {});

  const currentMonth = selectedMonth;

  const spendingData = Object.entries(categorySpending).map(
    ([category, spent]) => {
      const categoryBudget = budgets.find(
        (item) =>
          item.category.toLowerCase() === category.toLowerCase() &&
          item.month === currentMonth,
      );

      const budget = categoryBudget ? categoryBudget.amount : 0;

      const percentage = budget > 0 ? (spent / budget) * 100 : 0;

      return {
        category,
        spent,
        budget,
        percentage,
      };
    },
  );

  return (
    <div>
      <div className="overview-nav flex spc">
        <div className="over-hrd txt">Overview</div>
        <input
          type="month"
          value={selectedMonth}
          onChange={(e) => setSelectedMonth(e.target.value)}
        />
      </div>
      <div className="card-container flex wdt">
        <div className="balance cards rnd">
          <h2>Total Balance</h2>
          <div className="amount txt">
            {totalBalance.toLocaleString("en-IN", {
              style: "currency",
              currency: "INR",
            })}
          </div>
        </div>
        <div className="income cards rnd">
          <h2>Total Income</h2>
          <div className="income amount inc-amt">
            {totalIncome.toLocaleString("en-IN", {
              style: "currency",
              currency: "INR",
            })}
          </div>
        </div>
        <div className="expense cards rnd">
          <h2>Total Expense</h2>
          <div className="expense amount exp-amt">
            {totalExpense.toLocaleString("en-IN", {
              style: "currency",
              currency: "INR",
            })}
          </div>
        </div>
      </div>

      <div className="recent-transactions">
        <div className="header txt">
          <span>Recent Transactions</span>
        </div>

        <div className="transaction-cards wdt rnd">
          <div className="transaction-header txt grd">
            <span>Type</span>
            <span>Category</span>
            <span>Date</span>
            <span>Amount</span>
            <span>Account</span>
          </div>

          {recentTransaction.length > 0 ? (
            recentTransaction.map((transaction, index) => (
              <div className="transactions grd" key={index}>
                <span>{transaction.type}</span>
                <span>{transaction.category}</span>
                <span>{transaction.date}</span>
                <span>{transaction.amount}</span>
                <span>{transaction.account}</span>
              </div>
            ))
          ) : (
            <p className="mtxt">No transactions for this month.</p>
          )}
        </div>
      </div>

      <div className="spending-overview">
        <div className="header spc txt flex">
          <span>Spending Overview</span>
        </div>
        <div className="spending-chart wdt rnd">
          <div className="sp-hd flex grd cnt txt">
            <span>Category</span>
            <span></span>
            <span>Amount</span>
          </div>
          {spendingData.length === 0 ? (
            <p className="mtxt">No spending data available yet.</p>
          ) : (
            spendingData.map(({ category, spent, budget, percentage }) => (
              <div className="spends grd" key={category}>
                <span>{category}</span>
                <div className="bull wdt">
                  <div
                    className={`spending-bar ${
                      percentage > 100 ? "over-budget" : ""
                    }`}
                    style={{
                      width: `${Math.min(percentage, 100)}%`,
                    }}
                  ></div>
                </div>

                <span className="spent-amt flex">
                  {spent.toLocaleString("en-IN", {
                    style: "currency",
                    currency: "INR",
                    maximumFractionDigits: 0,
                  })}

                  {budget > 0
                    ? ` / ${budget.toLocaleString("en-IN", {
                        style: "currency",
                        currency: "INR",
                        maximumFractionDigits: 0,
                      })}`
                    : " / No Budget"}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Overview;
