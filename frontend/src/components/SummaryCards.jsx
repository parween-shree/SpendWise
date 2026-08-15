import { useEffect, useState } from "react";

function SummaryCards({ refresh }) {

  const [expenses, setExpenses] = useState([]);


  const fetchExpenses = async () => {

    try {

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/expenses`
      );

      const data = await response.json();

      setExpenses(data);

    } catch (error) {

      console.log(
        "Error fetching expenses:",
        error
      );

    }

  };


  useEffect(() => {

    fetchExpenses();

  }, [refresh]);


  // =========================
  // TOTAL
  // =========================

  const totalSpent = expenses.reduce(
    (total, expense) =>
      total + Number(expense.amount),
    0
  );


  // =========================
  // TRANSACTIONS
  // =========================

  const transactionCount = expenses.length;


  // =========================
  // AVERAGE
  // =========================

  const averageExpense =
    transactionCount > 0
      ? totalSpent / transactionCount
      : 0;


  return (

    <div className="summary-grid">


      {/* TOTAL */}

      <div className="summary-card">

        <div>

          <p>
            Total Spent
          </p>

          <h2>
            ₹{totalSpent.toLocaleString("en-IN")}
          </h2>

        </div>

        <span className="card-icon">
          💰
        </span>

      </div>


      {/* TRANSACTIONS */}

      <div className="summary-card">

        <div>

          <p>
            Transactions
          </p>

          <h2>
            {transactionCount}
          </h2>

        </div>

        <span className="card-icon">
          🧾
        </span>

      </div>


      {/* AVERAGE */}

      <div className="summary-card">

        <div>

          <p>
            Average Expense
          </p>

          <h2>
            ₹{Math.round(
              averageExpense
            ).toLocaleString("en-IN")}
          </h2>

        </div>

        <span className="card-icon">
          📊
        </span>

      </div>


    </div>

  );
}

export default SummaryCards;