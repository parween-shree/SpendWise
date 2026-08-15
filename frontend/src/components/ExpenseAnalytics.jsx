import { useEffect, useState } from "react";

function ExpenseAnalytics({ refresh }) {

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
  // CATEGORIES
  // =========================

  const categories = [
    "Food",
    "Travel",
    "Shopping",
    "Bills",
    "Entertainment",
    "Other"
  ];


  // =========================
  // CATEGORY TOTALS
  // =========================

  const categoryTotals = categories.map(
    (category) => {

      const total = expenses
        .filter(
          (expense) =>
            expense.category === category
        )
        .reduce(
          (sum, expense) =>
            sum + Number(expense.amount),
          0
        );

      return {
        category,
        total
      };

    }
  );


  // =========================
  // TOTAL SPENDING
  // =========================

  const totalSpent = expenses.reduce(
    (sum, expense) =>
      sum + Number(expense.amount),
    0
  );


  // =========================
  // CURRENT MONTH
  // =========================

  const currentDate = new Date();

  const currentMonth =
    currentDate.getMonth();

  const currentYear =
    currentDate.getFullYear();


  const monthlyExpenses = expenses.filter(
    (expense) => {

      const expenseDate =
        new Date(expense.date);

      return (
        expenseDate.getMonth() ===
          currentMonth &&
        expenseDate.getFullYear() ===
          currentYear
      );

    }
  );


  const monthlyTotal =
    monthlyExpenses.reduce(
      (sum, expense) =>
        sum + Number(expense.amount),
      0
    );


  // =========================
  // HIGHEST CATEGORY
  // =========================

  const highestCategory =
    categoryTotals.reduce(
      (highest, current) => {

        if (
          current.total >
          highest.total
        ) {
          return current;
        }

        return highest;

      },
      {
        category: "None",
        total: 0
      }
    );


  return (

    <div className="analytics-section">


      {/* =========================
          HEADER
      ========================= */}

      <div className="analytics-header">

        <div>

          <span className="small-heading">
            SPENDING ANALYSIS
          </span>

          <h2>
            Where does your money go?
          </h2>

          <p>
            See how your spending is distributed
            across categories.
          </p>

        </div>


        <div className="highest-category">

          <span>
            Highest spending
          </span>

          <strong>
            {highestCategory.category}
          </strong>

          <small>
            ₹
            {highestCategory.total.toLocaleString(
              "en-IN"
            )}
          </small>

        </div>

      </div>


      {/* =========================
          MONTHLY SUMMARY
      ========================= */}

      <div className="monthly-summary">

        <div className="monthly-icon">
          📅
        </div>


        <div className="monthly-content">

          <span>
            This Month
          </span>

          <strong>
            ₹{monthlyTotal.toLocaleString(
              "en-IN"
            )}
          </strong>

        </div>


        <div className="monthly-count">

          <span>
            Expenses
          </span>

          <strong>
            {monthlyExpenses.length}
          </strong>

        </div>

      </div>


      {/* =========================
          CATEGORY BARS
      ========================= */}

      <div className="analytics-list">

        {categoryTotals.map(
          (item) => {

            const percentage =
              totalSpent > 0
                ? (
                    item.total /
                    totalSpent
                  ) * 100
                : 0;


            return (

              <div
                className="analytics-item"
                key={item.category}
              >

                <div className="analytics-info">

                  <div className="analytics-category">

                    <span
                      className={`category-dot ${item.category.toLowerCase()}`}
                    >
                    </span>

                    <span>
                      {item.category}
                    </span>

                  </div>


                  <strong>
                    ₹
                    {item.total.toLocaleString(
                      "en-IN"
                    )}
                  </strong>

                </div>


                <div className="progress-background">

                  <div
                    className="progress-fill"
                    style={{
                      width: `${percentage}%`
                    }}
                  >
                  </div>

                </div>


                <span className="percentage">
                  {Math.round(
                    percentage
                  )}%
                </span>

              </div>

            );

          }
        )}

      </div>


      {/* =========================
          FOOTER
      ========================= */}

      <div className="analytics-footer">

        <span>
          Total tracked spending
        </span>

        <strong>
          ₹{totalSpent.toLocaleString(
            "en-IN"
          )}
        </strong>

      </div>


    </div>

  );

}

export default ExpenseAnalytics;