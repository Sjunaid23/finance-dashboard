function Wallet({ transactions, accounts }) {
  const walletAccounts = accounts
    .filter((account) => account.type === "Digital Wallet")
    .map((account) => account.name);

  const walletBalance = accounts
    .filter((account) => account.type === "Digital Wallet")
    .reduce((total, account) => total + Number(account.balance), 0);

  const walletAdd = transactions
    .filter(
      (transaction) =>
        walletAccounts.includes(transaction.account) &&
        transaction.type === "income",
    )
    .reduce((total, transaction) => total + Number(transaction.amount), 0);

  const walletSpent = transactions
    .filter(
      (transaction) =>
        walletAccounts.includes(transaction.account) &&
        transaction.type === "expenses",
    )
    .reduce((total, transaction) => total + Number(transaction.amount), 0);

  const walletTransaction = transactions.filter(
    (transaction) =>
      walletAccounts.includes(transaction.account) &&
      (transaction.type === "income" || transaction.type === "expenses"),
  );

  return (
    <div>
      <div className="wlt-section mtxt">
        <div className="wlt-hdr txt">Wallet</div>
      </div>
      <div className="wallet mtxt rnd">
        <div className="wlt-bal">Available Balance</div>
        <div className="wlt-amt txt">
          {walletBalance.toLocaleString("en-IN", {
            style: "currency",
            currency: "INR",
          })}
        </div>
        <div className="dgt-amt">Digital wallet</div>
      </div>
      <div className="wlt-crd">
        <div className="wlt-cards grd wdt spc mtxt">
          <div className="wlt-ad cbg grd rnd">
            <div className="wlt-crd-hdr">Money In ↑</div>
            <div className="wlt-amt grn">
              {walletAdd.toLocaleString("en-IN", {
                style: "currency",
                currency: "INR",
              })}
            </div>
          </div>
          <div className="wlt-sp cbg grd rnd">
            <div className="wlt-crd-hdr">Money Out ↓</div>
            <div className="wlt-amt red">
              {walletSpent.toLocaleString("en-IN", {
                style: "currency",
                currency: "INR",
              })}
            </div>
          </div>
        </div>

        <div className="wlt-trn wdt cbg txt">
          <div className="act-hrd">Wallet Transactions</div>
          {walletTransaction.length === 0 ? (
            <p className="empty-wallet">No Wallet Transactions</p>
          ) : (
            walletTransaction.map((transaction, index) => (
              <div className="tran-crd spc flex" key={index}>
                <div className="tran-act"> {transaction.category}</div>

                <div
                  className={
                    transaction.type === "income"
                      ? "tr-wlt-amt grn"
                      : "tr-wlt-amt red"
                  }
                >
                  {transaction.type === "income" ? "+" : "-"}₹
                  {Number(transaction.amount).toLocaleString("en-IN")}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
export default Wallet;
