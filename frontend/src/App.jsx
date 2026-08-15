import { useState } from "react";

import "./App.css";

import Navbar from "./components/Navbar";
import SummaryCards from "./components/SummaryCards";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseAnalytics from "./components/ExpenseAnalytics";
import ExpenseList from "./components/ExpenseList";

function App() {

  const [refresh, setRefresh] = useState(0);


  // =========================
  // EXPENSE ADDED
  // =========================

  const handleExpenseAdded = () => {

    setRefresh((previous) => previous + 1);

  };


  // =========================
  // CURRENT DATE
  // =========================

  const currentDate = new Date();

  const formattedDate = currentDate.toLocaleDateString(
    "en-IN",
    {
      day: "2-digit",
      month: "short",
      year: "numeric"
    }
  );


  return (
    <div className="app">

      {/* =========================
          NAVBAR
      ========================= */}

      <Navbar />


      <main className="dashboard">


        {/* =========================
            DASHBOARD HEADER
        ========================= */}

        <div className="dashboard-header">

          <div className="welcome-section">

            <span className="small-heading">
              PERSONAL FINANCE
            </span>

            <h1>
              Track your spending smarter.
            </h1>

            <p>
              Monitor your expenses and understand where your money goes.
            </p>

          </div>


          <div className="date-box">
            📅 &nbsp; {formattedDate}
          </div>

        </div>


        {/* =========================
            SUMMARY
        ========================= */}

        <SummaryCards
          refresh={refresh}
        />


        {/* =========================
            ADD EXPENSE
        ========================= */}

        <ExpenseForm
          onExpenseAdded={handleExpenseAdded}
        />


        {/* =========================
            ANALYTICS
        ========================= */}

        <ExpenseAnalytics
          refresh={refresh}
        />


        {/* =========================
            RECENT EXPENSES
        ========================= */}

        <div className="expense-heading">

          <div>

            <span className="small-heading">
              TRANSACTION HISTORY
            </span>

            <h2>
              Recent expenses
            </h2>

          </div>

        </div>


        <ExpenseList
          refresh={refresh}
        />

      </main>

    </div>
  );
}

export default App;