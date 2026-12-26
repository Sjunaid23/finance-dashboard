import overviewIcon from "../assets/overview.svg";
import transactionsIcon from "../assets/transactions.svg";
import analyticsIcon from "../assets/analytics.svg";
import accountsIcon from "../assets/accounts.svg";
import budgetIcon from "../assets/budget.svg";
import walletIcon from "../assets/wallet.svg";
import profileIcon from "../assets/profile.svg";
import { NavLink } from "react-router-dom";

function Sidebar({ darkMode, setDarkMode, showSidebar, setShowSidebar }) {
  return (
    <aside className={`sidebar flex ${showSidebar ? "sidebar-open" : ""}`}>
      {" "}
      <nav>
        <button
          className="close-sidebar flex"
          onClick={() => setShowSidebar(false)}
          aria-label="Close menu"
        >
          &times;
        </button>
        <NavLink to="/" onClick={() => setShowSidebar(false)}>
          <img src={overviewIcon} alt="" className="nav-icon int" />
          Overview
        </NavLink>
        <NavLink to="/transactions" onClick={() => setShowSidebar(false)}>
          <img src={transactionsIcon} alt="" className="nav-icon int" />
          Transactions
        </NavLink>
        <NavLink to="/analytics" onClick={() => setShowSidebar(false)}>
          <img src={analyticsIcon} alt="" className="nav-icon int" />
          Analytics
        </NavLink>
        <NavLink to="/accounts" onClick={() => setShowSidebar(false)}>
          <img src={accountsIcon} alt="" className="nav-icon int" />
          Accounts
        </NavLink>
        <NavLink to="/budget" onClick={() => setShowSidebar(false)}>
          <img src={budgetIcon} alt="" className="nav-icon int" />
          Budget
        </NavLink>

        <NavLink to="/wallet" onClick={() => setShowSidebar(false)}>
          <img src={walletIcon} alt="" className="nav-icon int" />
          Wallet
        </NavLink>
      </nav>
      <div className="sidebar-footer">
        <button
          className="theme-toggle flex cnt"
          onClick={() => setDarkMode(!darkMode)}
        >
          <span>{darkMode ? "Dark Mode" : "Light Mode"}</span>
          <div
            className={`toggle-circle flex cnt  ${darkMode ? "toggle-blk-circle" : "toggle-white-crl"}`}
          >
            <div
              className={`tgl-btn ${darkMode ? "tgl-drk-btn" : "tgl-wht-btn"}`}
            ></div>
          </div>
        </button>

        <NavLink
          to="/profile"
          className="profile flex"
          onClick={() => setShowSidebar(false)}
        >
          <div className="avatar cnt">
            <img src={profileIcon} alt="Profile" className="profile-icon" />
          </div>

          <div>
            <strong>Junaid</strong>
            <small>Profile</small>
          </div>
        </NavLink>
      </div>
    </aside>
  );
}

export default Sidebar;
