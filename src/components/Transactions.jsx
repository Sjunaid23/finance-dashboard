import { useState, useEffect } from "react";
import closeIcon from "../assets/cancel.svg";
import searchIcon from "../assets/search.svg";

function Transactions({
  transactions,
  setTransactions,
  accounts,
  setAccounts,
}) {
  const [showForm, setShowForm] = useState(false);
  const [selectedAccount, setSelectedAccount] = useState("");
  const [selectedType, setSelectedType] = useState("all");
  const [searchText, setSearchText] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);
  const [type, setType] = useState("income");
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");
  const [date, setDate] = useState("");
  const [selectedRange, setSelectedRange] = useState("all");
  useEffect(() => {
    localStorage.setItem("transactions", JSON.stringify(transactions));
  }, [transactions]);

  const today = new Date();
  today.setHours(0, 0, 0, 0);
  const startOfWeek = new Date(today);
  const day = today.getDay();
  const daysSinceMonday = day === 0 ? 6 : day - 1;

  startOfWeek.setDate(startOfWeek.getDate() - daysSinceMonday);

  const startOfMonth = new Date(today.getFullYear(), today.getMonth(), 1);

  const startOfLastThreeMonths = new Date(
    today.getFullYear(),
    today.getMonth() - 2,
    1,
  );

  const startOfYear = new Date(today.getFullYear(), 0, 1);

  const matchesDateRange = (transaction) => {
    const transactionDate = new Date(transaction.date + "T00:00:00");

    return (
      selectedRange === "all" ||
      (selectedRange === "today" &&
        transactionDate.getTime() === today.getTime()) ||
      (selectedRange === "week" &&
        transactionDate >= startOfWeek &&
        transactionDate <= today) ||
      (selectedRange === "month" &&
        transactionDate >= startOfMonth &&
        transactionDate <= today) ||
      (selectedRange === "lastThreeMonths" &&
        transactionDate >= startOfLastThreeMonths &&
        transactionDate <= today) ||
      (selectedRange === "year" &&
        transactionDate >= startOfYear &&
        transactionDate <= today)
    );
  };

  const filteredTransactions = transactions
    .filter(
      (transaction) =>
        (selectedType === "all" || transaction.type === selectedType) &&
        (searchText.trim() === "" ||
          transaction.category
            .toLowerCase()
            .includes(searchText.trim().toLowerCase())) &&
        matchesDateRange(transaction),
    )
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  function updateAccountBalance(accountName, amount) {
    setAccounts((prevAccounts) =>
      prevAccounts.map((account) =>
        account.name === accountName
          ? {
              ...account,
              balance: Number(account.balance) + amount,
            }
          : account,
      ),
    );
  }

  function getBalanceChange(transaction) {
    const amount = Number(transaction.amount);

    if (transaction.type === "income") {
      return amount;
    }

    if (transaction.type === "expenses") {
      return -amount;
    }

    return 0;
  }

  function handleSubmit(e) {
    e.preventDefault();

    if (
      !category.trim() ||
      !amount ||
      Number(amount) <= 0 ||
      !date ||
      !selectedAccount
    ) {
      return;
    }

    const newTransaction = {
      type: type,
      category: category,
      amount: amount,
      date: date,
      account: selectedAccount,
    };

    if (editingIndex !== null) {
      const oldTransaction = transactions[editingIndex];

      updateAccountBalance(
        oldTransaction.account,
        -getBalanceChange(oldTransaction),
      );

      updateAccountBalance(
        newTransaction.account,
        getBalanceChange(newTransaction),
      );

      const updatedTransactions = [...transactions];
      updatedTransactions[editingIndex] = newTransaction;
      setTransactions(updatedTransactions);
    } else {
      updateAccountBalance(
        newTransaction.account,
        getBalanceChange(newTransaction),
      );

      setTransactions([...transactions, newTransaction]);
    }

    setEditingIndex(null);
    setShowForm(false);

    setType("income");
    setCategory("");
    setAmount("");
    setDate("");
    setSelectedAccount("");
  }
  function handleDelete(index) {
    const deletedTransaction = transactions[index];

    updateAccountBalance(
      deletedTransaction.account,
      -getBalanceChange(deletedTransaction),
    );

    const updatedTransactions = transactions.filter((_, i) => i !== index);

    setTransactions(updatedTransactions);
  }

  return (
    <div>
      <div className="trn-hdr flex spc cnt">
        <div className="tran-hd txt">Transactions</div>
        <button
          className="add-trn flex cnt txt rnd"
          onClick={() => {
            setEditingIndex(null);
            setType("income");
            setCategory("");
            setAmount("");
            setDate("");
            setShowForm(true);
          }}
        >
          Add Transaction
        </button>
      </div>
      {showForm && (
        <div className="form flex cnt">
          <form onSubmit={handleSubmit}>
            <div className="form-cards cbg txt">
              <div className="frm-hrd flex cbg cnt spc rnd">
                <h4>
                  {editingIndex !== null
                    ? "Edit Transaction"
                    : "Add Transaction"}
                </h4>
                <button
                  className="cls-btn cbg"
                  type="button"
                  onClick={() => setShowForm(false)}
                >
                  <img src={closeIcon} alt="" className="frm-close" />
                </button>
              </div>
              <div className="frm-card">
                <div className="frm-hd mtxt">Type</div>
                <select value={type} onChange={(e) => setType(e.target.value)}>
                  <option value="income">Income</option>
                  <option value="expenses">Expenses</option>
                  <option value="others">Others</option>
                </select>
              </div>
              <div className="frm-card">
                <div className="frm-hd mtxt">Category</div>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />
              </div>
              <div className="frm-card">
                <div className="frm-hd mtxt">Amount</div>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
              </div>
              <div className="frm-card">
                <div className="frm-hd mtxt">Account</div>
                <select
                  value={selectedAccount}
                  onChange={(e) => setSelectedAccount(e.target.value)}
                  required
                >
                  <option value="">Select Account</option>

                  {accounts.map((account, index) => (
                    <option key={index} value={account.name}>
                      {account.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="frm-card">
                <div className="frm-hd mtxt">Date</div>
                <input
                  type="date"
                  value={date}
                  onChange={(e) => setDate(e.target.value)}
                />
              </div>
              <div className="form-btn flex">
                <button
                  className="frm-cancel"
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingIndex(null);
                  }}
                >
                  Cancel
                </button>
                <button className="frm-btn" type="submit">
                  {editingIndex !== null ? "Save" : "Submit"}
                </button>
              </div>
            </div>
          </form>
        </div>
      )}
      <div className="navbar flex spc ">
        <div className="search flex cnt">
          <img className="search-img" src={searchIcon} alt="Search" />
          <input
            type="text"
            placeholder="Search"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
          />
        </div>
        <div className="type flex">
          <select
            value={selectedType}
            onChange={(e) => setSelectedType(e.target.value)}
          >
            <option value="all">All Type</option>
            <option value="income">Income</option>
            <option value="expenses">Expenses</option>
            <option value="others">Others</option>
          </select>
        </div>
        <div className="range flex">
          <select
            value={selectedRange}
            onChange={(e) => setSelectedRange(e.target.value)}
          >
            <option value="all">All</option>
            <option value="today">Today</option>
            <option value="week">This Week</option>
            <option value="month">This Month</option>
            <option value="lastThreeMonths">Last Three Months</option>
            <option value="year">This Year</option>
          </select>
        </div>
      </div>
      <div className="transaction-section cbg mtxt wdt">
        <div className="header grd spc cbg">
          <span>Type</span>
          <span>Category</span>
          <span>Date</span>
          <span>Amount</span>
          <span>Account</span>
          <span></span>
        </div>
        {filteredTransactions.length === 0 ? (
          <p className="empty-transactions">No transactions added.</p>
        ) : (
          filteredTransactions.map((transaction, index) => (
            <div className="content grd" key={index}>
              <span>{transaction.type}</span>
              <span>{transaction.category}</span>
              <span>{transaction.date}</span>
              <span
                className={
                  Number(transaction.amount) < 0
                    ? "expense-amount"
                    : transaction.type === "expenses"
                      ? "exp-amt"
                      : "inc-amt"
                }
              >
                {transaction.type === "expenses" ||
                Number(transaction.amount) < 0
                  ? "−"
                  : "+"}
                {Math.abs(Number(transaction.amount))}
              </span>
              <span>{transaction.account}</span>
              <div className="tran-btn flex">
                <button
                  className="edit-btn"
                  value={index}
                  onClick={() => {
                    const originalIndex = transactions.indexOf(transaction);
                    const selected = transactions[originalIndex];

                    setType(selected.type);
                    setCategory(selected.category);
                    setAmount(selected.amount);
                    setDate(selected.date);
                    setSelectedAccount(selected.account);
                    setEditingIndex(originalIndex);
                    setShowForm(true);
                  }}
                >
                  Edit
                </button>
                <button
                  className="delete-btn"
                  onClick={() =>
                    handleDelete(transactions.indexOf(transaction))
                  }
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
export default Transactions;
