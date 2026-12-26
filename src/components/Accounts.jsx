import closeIcon from "../assets/cancel.svg";
import { useState } from "react";

function Accounts({ accounts, setAccounts }) {
  const [showForm, setShowForm] = useState(false);
  const [accountName, setAccountName] = useState("");
  const [accountType, setAccountType] = useState("");
  const [balance, setBalance] = useState("");
  const [editingIndex, setEditingIndex] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!accountName.trim() || !accountType || balance === "") {
      return;
    }

    if (Number(balance) < 0) {
      return;
    }
    const duplicateAccount = accounts.some(
      (item, index) =>
        item.name.trim().toLowerCase() === accountName.trim().toLowerCase() &&
        index !== editingIndex,
    );

    if (duplicateAccount) {
      alert("Account already exists.");
      return;
    }

    const newAccount = {
      name: accountName,
      type: accountType,
      balance: Number(balance),
    };

    if (editingIndex !== null) {
      const updatedAccounts = [...accounts];
      updatedAccounts[editingIndex] = newAccount;
      setAccounts(updatedAccounts);
    } else {
      setAccounts([...accounts, newAccount]);
    }

    setEditingIndex(null);
    setShowForm(false);

    setAccountName("");
    setAccountType("");
    setBalance("");
  };

  const handleDelete = (index) => {
    const updatedAccounts = accounts.filter((_, i) => i !== index);
    setAccounts(updatedAccounts);
  };

  const bankTotal = accounts
    .filter((account) => account.type === "Bank Account")
    .reduce((total, account) => total + account.balance, 0);

  const cashTotal = accounts
    .filter((account) => account.type === "Cash")
    .reduce((total, account) => total + account.balance, 0);

  const walletTotal = accounts
    .filter((account) => account.type === "Digital Wallet")
    .reduce((total, account) => total + account.balance, 0);

  return (
    <div>
      <div className="accounts mtxt">
        <div className="account-navbar flex wdth spc">
          <div className="hdr txt">Accounts</div>
          <button
            className="add-btn flex cnt txt rnd"
            onClick={() => {
              setEditingIndex(null);
              setAccountName("");
              setAccountType("");
              setBalance("");
              setShowForm(true);
            }}
          >
            Add Account
          </button>
        </div>
        {showForm && (
          <div className="form-add-act cnt flex wdt">
            <form onSubmit={handleSubmit}>
              <div className="acc-form frm-hrd cbg flex rnd">
                <h2>
                  {editingIndex !== null ? "Edit Account" : "Add Account"}
                </h2>

                <button
                  className="cls-btn cbg"
                  type="button"
                  onClick={() => {
                    setShowForm(false);
                    setEditingIndex(null);
                    setAccountName("");
                    setAccountType("");
                    setBalance("");
                  }}
                >
                  <img src={closeIcon} alt="Close" className="frm-close" />
                </button>
                <label>Account Name</label>
                <input
                  type="text"
                  placeholder="Enter account name"
                  value={accountName}
                  onChange={(e) => setAccountName(e.target.value)}
                />

                <label>Account Type</label>
                <select
                  value={accountType}
                  onChange={(e) => setAccountType(e.target.value)}
                >
                  <option value="">Select account type</option>
                  <option value="Bank Account">Bank Account</option>
                  <option value="Cash">Cash</option>
                  <option value="Digital Wallet">Digital Wallet</option>
                  <option value="Others">Others</option>
                </select>

                <label>Balance</label>
                <input
                  type="number"
                  placeholder="Enter balance"
                  value={balance}
                  onChange={(e) => setBalance(e.target.value)}
                />
                <div className="form-btns">
                  <button
                    className="can-btn acc"
                    type="button"
                    onClick={() => {
                      setShowForm(false);
                      setEditingIndex(null);
                      setAccountName("");
                      setAccountType("");
                      setBalance("");
                    }}
                  >
                    Cancel
                  </button>

                  <button className="add-form-btn" type="submit">
                    {editingIndex !== null ? "Save Changes" : "Add Account"}
                  </button>
                </div>
              </div>
            </form>
          </div>
        )}
        <div className="acc-bal grd">
          <div className="bal-card cbg flex grd spc wdt mtxt rnd">
            <div className="bal-cat">Bank Account</div>
            <div className="bal-amt txt">
              {bankTotal.toLocaleString("en-IN", {
                style: "currency",
                currency: "INR",
              })}
            </div>
          </div>
          <div className="bal-card cbg grd spc wdt mtxt">
            <div className="bal-cat">Cash</div>
            <div className="bal-amt txt">
              {cashTotal.toLocaleString("en-IN", {
                style: "currency",
                currency: "INR",
              })}
            </div>
          </div>

          <div className="bal-card cbg grd spc wdt mtxt">
            <div className="bal-cat">Digital Wallet</div>
            <div className="bal-amt txt">
              {walletTotal.toLocaleString("en-IN", {
                style: "currency",
                currency: "INR",
              })}
            </div>
          </div>
        </div>

        <div className="accounts-section cbg rnd">
          <div className="ac-hd grd txt cbg">
            <span className="all-acc">All Accounts</span>
            <span className="acc-bal">Balance</span>
            <span></span>
          </div>
          {accounts.length === 0 ? (
            <p className="empty-accounts">No account added.</p>
          ) : (
            accounts.map((account, index) => (
              <div className="all-alc grd txt" key={index}>
                <div className="bal-in">{account.name}</div>

                <div className="bal-am">
                  {account.balance.toLocaleString("en-IN", {
                    style: "currency",
                    currency: "INR",
                  })}
                </div>

                <div className="acc-actions flex">
                  <button
                    className="edit-btn"
                    onClick={() => {
                      setAccountName(account.name);
                      setAccountType(account.type);
                      setBalance(String(account.balance));
                      setEditingIndex(index);
                      setShowForm(true);
                    }}
                  >
                    Edit
                  </button>
                  <button
                    className="delete-btn"
                    onClick={() => handleDelete(index)}
                  >
                    Delete
                  </button>{" "}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
export default Accounts;
