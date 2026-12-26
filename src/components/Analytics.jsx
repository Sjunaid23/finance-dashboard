function Analytics({ transactions }) {
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  const currentYear = new Date().getFullYear();

  const monthlyData = months.map((month, index) => {
    const monthTransactions = transactions.filter((transaction) => {
      const [year, transactionMonth] = transaction.date.split("-").map(Number);

      return transactionMonth - 1 === index && year === currentYear;
    });

    const income = monthTransactions
      .filter((transaction) => transaction.type === "income")
      .reduce((total, transaction) => total + Number(transaction.amount), 0);

    const expenses = monthTransactions
      .filter((transaction) => transaction.type === "expenses")
      .reduce((total, transaction) => total + Number(transaction.amount), 0);

    return {
      month,
      income,
      expenses,
    };
  });

  const maxMonthlyValue = Math.max(
    ...monthlyData.flatMap((item) => [item.income, item.expenses]),
    1,
  );

  const expenseTransactions = transactions.filter(
    (transaction) => transaction.type === "expenses",
  );
  const totalExpenseAmount = expenseTransactions.reduce(
    (total, transaction) => total + Number(transaction.amount),
    0,
  );

  const categoryTotals = expenseTransactions.reduce((totals, transaction) => {
    const category = transaction.category;

    totals[category] = (totals[category] || 0) + Number(transaction.amount);

    return totals;
  }, {});

  const categoryData = Object.entries(categoryTotals).map(
    ([category, amount]) => ({
      category,
      amount,
      percentage:
        totalExpenseAmount > 0 ? (amount / totalExpenseAmount) * 100 : 0,
    }),
  );

  return (
    <div>
      <div className="analytics-section">
        <div className="analy-hd txt">Analytics</div>

        <div className="income-expenses wdt cbg mtxt">
          <h2 className="ana-hrd txt">Income vs Expenses</h2>
          <div className="analytics-bar flex spc wdt mtxt cbg">
            {monthlyData.map((item) => (
              <div className="month" key={item.month}>
                <div className="bars flex">
                  <div
                    className="inc-bar"
                    style={{
                      height: `${(item.income / maxMonthlyValue) * 100}%`,
                    }}
                  ></div>

                  <div
                    className="exp-bar"
                    style={{
                      height: `${(item.expenses / maxMonthlyValue) * 100}%`,
                    }}
                  ></div>
                </div>

                <div className="month-ftr">{item.month}</div>
              </div>
            ))}
          </div>
          <div className="btm flex">
            <div className="legend-item flex">
              <div className="income-crl"></div>
              <div className="inc">Income</div>
            </div>
            <div className="legend-item flex">
              <div className="expenses-crl"></div>
              <div className="exp">Expenses</div>
            </div>
          </div>
        </div>
        <div className="spending cbg mtxt wdt rnd">
          <h2 className="spend-analy txt cbg">Spending by Category</h2>

          <div className="spending-list">
            {categoryData.length === 0 ? (
              <p className="empty-analytics">No expense data available.</p>
            ) : (
              categoryData.map((item) => (
                <div className="analytic-bar" key={item.category}>
                  <div className="spent-cat-bar flex spc">
                    <div className="cat-bar">{item.category}</div>
                    <div className="per-bar">
                      {Math.round(item.percentage)}%
                    </div>
                  </div>

                  <div className="amount-bar">₹{item.amount}</div>
                  <div
                    className="analy-bar"
                    style={{ width: `${item.percentage}%` }}
                  ></div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>{" "}
    </div>
  );
}
export default Analytics;
