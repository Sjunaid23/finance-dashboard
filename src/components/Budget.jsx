import { useState } from "react";
import closeIcon from "../assets/cancel.svg";

function Budget({ transactions, budgets, setBudgets }) {
  const [showForm, setShowForm] = useState(false);
  const [category, setCategory] = useState("");
  const [amount, setAmount] = useState("");

  const [budgetMonth, setBudgetMonth] = useState("");
  const [selectedMonth, setSelectedMonth] = useState(
    new Date().toISOString().slice(0, 7),
  );

  const [editingIndex, setEditingIndex] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!category.trim() || !amount || Number(amount) <= 0 || !budgetMonth) {
      return;
    }

    const duplicateBudget = budgets.some(
      (item, index) =>
        item.category.trim().toLowerCase() === category.trim().toLowerCase() &&
        item.month === budgetMonth &&
        index !== editingIndex,
    );

    if (duplicateBudget) {
      alert("A budget for this category and month already exists.");
      return;
    }

    const newBudget = {
      category: category,
      amount: Number(amount),
      month: budgetMonth,
    };

    if (editingIndex !== null) {
      const updatedBudgets = [...budgets];
      updatedBudgets[editingIndex] = newBudget;
      setBudgets(updatedBudgets);
    } else {
      setBudgets([...budgets, newBudget]);
    }
    setCategory("");
    setAmount("");
    setBudgetMonth("");
    setShowForm(false);
    setEditingIndex(null);
  };

  const handleEdit = (index) => {
    const selectedBudget = budgets[index];

    setCategory(selectedBudget.category);
    setAmount(selectedBudget.amount);
    setBudgetMonth(selectedBudget.month);

    setEditingIndex(index);
    setShowForm(true);
  };

  const handleDelete = (index) => {
    const updatedBudgets = budgets.filter((item, i) => i !== index);
    setBudgets(updatedBudgets);
  };

  const filteredBudgets = budgets.filter(
    (item) => item.month === selectedMonth,
  );

  const totalBudget = filteredBudgets.reduce((total, item) => {
    return total + item.amount;
  }, 0);

  const getCategorySpent = (item) => {
    return transactions
      .filter(
        (transaction) =>
          transaction.type === "expenses" &&
          transaction.category === item.category &&
          transaction.date.startsWith(item.month),
      )
      .reduce((total, transaction) => {
        return total + Number(transaction.amount);
      }, 0);
  };

  const totalSpent = filteredBudgets.reduce((total, item) => {
    return total + getCategorySpent(item);
  }, 0);

  const getCategoryPercentage = (item) => {
    const spent = getCategorySpent(item);

    return item.amount > 0 ? (spent / item.amount) * 100 : 0;
  };

  return (
    <div>
      <div className="budget mtxt wdt">
        <div className="budget-navbar flex spc">
          <div className="bd txt">Budget</div>
          <div className="month-filter flex">
            <input
              type="month"
              value={selectedMonth}
              onChange={(e) => setSelectedMonth(e.target.value)}
            />

            <button
              className="add-btn flex cnt txt rnd"
              onClick={() => setShowForm(true)}
            >
              Add Budget
            </button>
          </div>
        </div>
        {showForm && (
          <div className="budget-section flex cnt">
            <form onSubmit={handleSubmit}>
              <div className="budget-form flex cbg">
                <div className="bud-frm-hd flex spc txt">
                  <h2>
                    {editingIndex !== null ? "Edit Budget" : "Add Budget"}
                  </h2>

                  <button
                    className="cls-btn cbg"
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingIndex(null);
                      setCategory("");
                      setAmount("");
                      setBudgetMonth("");
                    }}
                  >
                    <img src={closeIcon} alt="Close" className="frm-close" />
                  </button>
                </div>
                <label>Category Name</label>
                <input
                  type="text"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                />
                <label>Budget Amount</label>
                <input
                  type="number"
                  value={amount}
                  onChange={(e) => setAmount(e.target.value)}
                />
                <label>budget Month</label>
                <input
                  type="month"
                  value={budgetMonth}
                  onChange={(e) => setBudgetMonth(e.target.value)}
                />
                <div className="form-btns">
                  <button
                    className="can-btn"
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingIndex(null);
                      setCategory("");
                      setAmount("");
                      setBudgetMonth("");
                    }}
                  >
                    Cancel
                  </button>

                  <button className="add-form-btn" type="submit">
                    {editingIndex !== null ? "Update Budget" : "Add Budget"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}

        <div className="budget-cards mtxt wdt spc grd">
          <div className="bud-card grd cbg">
            <div className="total-bud mtxt">Total Budget</div>
            <div className="bud-amt txt">{totalBudget}</div>
          </div>
          <div className="bud-card grd cbg">
            <div className="total-bud txt">Total Spent</div>
            <div className="bud-amt exp-amt">{totalSpent}</div>
          </div>
          <div className="bud-card grd cbg">
            <div className="total-bud mtxt">Remaining</div>
            <div className="bud-amt txt">{totalBudget - totalSpent}</div>
          </div>
        </div>

        <div className="bud-cat cbg rnd">
          <div className="cat-hdr txt">Budget by Category</div>

          <div className="bud-header cbg mtxt grd">
            <span>Category</span>
            <span>Budget Amount</span>
            <span>Month</span>
          </div>
          <div className="bud-list">
            {filteredBudgets.length > 0 ? (
              filteredBudgets.map((item) => {
                const originalIndex = budgets.indexOf(item);
                const spent = getCategorySpent(item);
                const percentage = getCategoryPercentage(item);
                const remaining = item.amount - spent;

                return (
                  <div className="bud-bar spc" key={originalIndex}>
                    <div className="bud-row grd txt">
                      <span>{item.category}</span>
                      <span>{item.amount}</span>
                      <span>{item.month}</span>
                    </div>

                    <div className="bud-progress-info">
                      <div className="bud-progress-track">
                        <div
                          className={`bud-progress-fill ${
                            percentage > 100 ? "over-budget" : ""
                          }`}
                          style={{
                            width: `${Math.min(percentage, 100)}%`,
                          }}
                        ></div>
                      </div>

                      <div className="spent-btns flex">
                        <div className="spent-amt flex spc mtxt">
                          <span>
                            ₹{spent} / {Math.round(percentage)}%
                          </span>
                          <span>
                            {remaining >= 0
                              ? `₹${remaining} remaining`
                              : `₹${Math.abs(remaining)} over budget`}
                          </span>
                        </div>

                        <button
                          className="edit-btn"
                          onClick={() => handleEdit(originalIndex)}
                        >
                          Edit
                        </button>

                        <button
                          className="delete-btn"
                          onClick={() => handleDelete(originalIndex)}
                        >
                          Delete
                        </button>
                      </div>
                    </div>
                  </div>
                );
              })
            ) : (
              <div className="no-budgets">No budgets for this month.</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
export default Budget;
