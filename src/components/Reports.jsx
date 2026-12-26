function Reports(){

    return(
        <div>
            <div className="reports">
                <div className="report-navbar wdt mtxt">
                    <div className="rpt txt">Reports</div>
                </div>
                <div className="report-cards spc mtxt wdt grd">
                    <div className="rpt-card grd cbg">
                        <div className="rpt-hdr">Total Income</div>
                        <div className="rpt-amt">₹25,000</div>
                    </div>
                    <div className="rpt-card grd cbg">
                        <div className="rpt-hdr">Total Expenses</div>
                        <div className="rpt-amt">₹12,000</div>
                    </div>
                    <div className="rpt-card grd cbg">
                        <div className="rpt-hdr">Net Savings</div>
                        <div className="rpt-amt">₹13,000</div>
                    </div>
                </div>
                <div className="report-bar mtxt cbg ">
                    <div className="bar-hdr txt">Financial Summary</div>
                    <div className="rpt-bar flex spc wdth">
                        <div className="cat-rpt-bar">Income</div>
                        <div className="amt-rpt-bar">₹25,000</div>
                    </div>
                     <div className="reports-bar-inc"></div>
                    <div className="rpt-bar flex spc wdt">
                        <div className="cat-rpt-bar">Expenses</div>
                        <div className="amt-rpt-bar">₹12,000</div>
                    </div>
                     <div className="reports-bar-exp"></div>
                </div>
                <div className="activity-rpt cbg wdt">
                    <div className="act-hdr txt">Recent Activity</div>
                    <div className="rnt-act flex mtxt spc">
                        <div className="act-inc">Monthly Salary</div>
                        <div className="act-inc">+₹25,000</div>
                    </div>
                    <div className="rnt-act flex mtxt spc">
                        <div className="act-inc">Grocery Shopping</div>
                        <div className="act-inc">−₹2,000</div>
                    </div>
                    <div className="rnt-act flex mtxt spc">
                        <div className="act-inc">Travel Expense</div>
                        <div className="act-inc">−₹1,500</div>
                    </div>

                </div>
            </div>
        </div>
    )
}
export default Reports;

/* reports 
.rpt{
     font-size: larger;
  font-weight: 700;
}
.report-cards{
  grid-template-columns: repeat(3, 1fr);
}
.rpt-card{
  padding: 20px;
  margin-top: 10px;
  grid-template-columns: 1fr;
  gap: 10px;
  border: 2px solid var(--bg);
  border-radius: 8px;
}
.report-bar{
  padding: 10px;
    border-radius: 8px;
      margin-top: 5px;
}
.bar-hdr{
  font-size: medium;
  font-weight: 400;
}
.rpt-bar{
  padding: 10px;
}
.reports-bar-inc{
  background-color: rgb(68, 234, 68);
    width: 90%;
  height: 8px;
  border-radius: 6%;
}
.reports-bar-exp{
  background-color: rgb(244, 66, 66);
  width: 90%;
  height: 8px;
  border-radius: 6%;
}
.act-hdr{
    font-size: medium;
  font-weight: 400;
}
.activity-rpt{
  margin-top: 6px;
  padding: 10px;
  border-radius: 8px;
}
.rnt-act{
  padding: 15px;
  border-bottom: 1px solid var(--border);
} */