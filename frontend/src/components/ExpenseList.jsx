import { useEffect, useState } from "react";

function ExpenseList({ refresh }) {
  const [expenses, setExpenses] = useState([]);

  const [editingId, setEditingId] = useState(null);

  const [editTitle, setEditTitle] = useState("");
  const [editAmount, setEditAmount] = useState("");
  const [editCategory, setEditCategory] = useState("Food");
  const [editDate, setEditDate] = useState("");

  // Search and filter
  const [search, setSearch] = useState("");
  const [categoryFilter, setCategoryFilter] = useState("All");


  // =========================
  // GET EXPENSES
  // =========================

  const fetchExpenses = async () => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/expenses`
      );

      const data = await response.json();

      setExpenses(data);

    } catch (error) {
      console.log("Error fetching expenses:", error);
    }
  };


  useEffect(() => {
    fetchExpenses();
  }, [refresh]);


  // =========================
  // DELETE
  // =========================

  const handleDelete = async (id) => {
    try {
      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/expenses/${id}`,
        {
          method: "DELETE"
        }
      );

      const data = await response.json();

      console.log(data);

      if (response.ok) {
        setExpenses((previousExpenses) =>
          previousExpenses.filter(
            (expense) => expense.id !== id
          )
        );
      }

    } catch (error) {
      console.log("Error deleting expense:", error);
    }
  };


  // =========================
  // START EDIT
  // =========================

  const handleEdit = (expense) => {
    setEditingId(expense.id);

    setEditTitle(expense.title);
    setEditAmount(expense.amount);
    setEditCategory(expense.category);
    setEditDate(expense.date);
  };


  // =========================
  // UPDATE
  // =========================

  const handleUpdate = async (id) => {

    const updatedExpense = {
      title: editTitle,
      amount: Number(editAmount),
      category: editCategory,
      date: editDate
    };

    try {

      const response = await fetch(
        `${import.meta.env.VITE_API_URL}/expenses/${id}`,
        {
          method: "PUT",

          headers: {
            "Content-Type": "application/json"
          },

          body: JSON.stringify(updatedExpense)
        }
      );

      const data = await response.json();

      console.log(data);

      if (response.ok) {

        setExpenses((previousExpenses) =>
          previousExpenses.map((expense) =>
            expense.id === id
              ? data.expense
              : expense
          )
        );

        setEditingId(null);
      }

    } catch (error) {
      console.log("Error updating expense:", error);
    }
  };


  // =========================
  // FILTER EXPENSES
  // =========================

  const filteredExpenses = expenses.filter((expense) => {

    const matchesSearch =
      expense.title
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesCategory =
      categoryFilter === "All" ||
      expense.category === categoryFilter;

    return matchesSearch && matchesCategory;
  });


  // =========================
  // EMPTY STATE
  // =========================

  if (expenses.length === 0) {

    return (
      <div className="expense-section">

        <div className="empty-expenses">

          <div className="empty-icon">
            ₹
          </div>

          <h3>
            No expenses found
          </h3>

          <p>
            Add your first expense to see it here.
          </p>

        </div>

      </div>
    );
  }


  return (

    <div className="expense-section">

      {/* =========================
          FILTER BAR
      ========================= */}

      <div className="filter-bar">

        <div className="search-box">

          🔍

          <input
            type="text"
            placeholder="Search expenses..."
            value={search}
            onChange={(e) =>
              setSearch(e.target.value)
            }
          />

        </div>


        <select
          className="category-filter"
          value={categoryFilter}
          onChange={(e) =>
            setCategoryFilter(e.target.value)
          }
        >

          <option value="All">
            All Categories
          </option>

          <option value="Food">
            🍔 Food
          </option>

          <option value="Travel">
            🚌 Travel
          </option>

          <option value="Shopping">
            🛍️ Shopping
          </option>

          <option value="Bills">
            💡 Bills
          </option>

          <option value="Entertainment">
            🎬 Entertainment
          </option>

          <option value="Other">
            📦 Other
          </option>

        </select>

      </div>


      {/* =========================
          NO SEARCH RESULT
      ========================= */}

      {filteredExpenses.length === 0 ? (

        <div className="no-results">

          <div className="no-result-icon">
            🔍
          </div>

          <h3>
            No matching expenses
          </h3>

          <p>
            Try a different search or category.
          </p>

        </div>

      ) : (

        <div className="expense-list">

          {filteredExpenses.map((expense) => (

            <div
              className="expense-item"
              key={expense.id}
            >

              {editingId === expense.id ? (

                /* =========================
                   EDIT MODE
                ========================= */

                <div className="edit-form">

                  <div className="edit-fields">

                    <input
                      type="text"
                      value={editTitle}
                      onChange={(e) =>
                        setEditTitle(e.target.value)
                      }
                    />

                    <input
                      type="number"
                      value={editAmount}
                      onChange={(e) =>
                        setEditAmount(e.target.value)
                      }
                    />

                    <select
                      value={editCategory}
                      onChange={(e) =>
                        setEditCategory(e.target.value)
                      }
                    >

                      <option value="Food">
                        🍔 Food
                      </option>

                      <option value="Travel">
                        🚌 Travel
                      </option>

                      <option value="Shopping">
                        🛍️ Shopping
                      </option>

                      <option value="Bills">
                        💡 Bills
                      </option>

                      <option value="Entertainment">
                        🎬 Entertainment
                      </option>

                      <option value="Other">
                        📦 Other
                      </option>

                    </select>

                    <input
                      type="date"
                      value={editDate}
                      onChange={(e) =>
                        setEditDate(e.target.value)
                      }
                    />

                  </div>


                  <div className="edit-actions">

                    <button
                      className="save-button"
                      onClick={() =>
                        handleUpdate(expense.id)
                      }
                    >
                      Save
                    </button>

                    <button
                      className="cancel-button"
                      onClick={() =>
                        setEditingId(null)
                      }
                    >
                      Cancel
                    </button>

                  </div>

                </div>

              ) : (

                /* =========================
                   NORMAL MODE
                ========================= */

                <>

                  <div className="expense-info">

                    <span className="expense-icon">

                      {expense.category === "Food" && "🍔"}

                      {expense.category === "Travel" && "🚌"}

                      {expense.category === "Shopping" && "🛍️"}

                      {expense.category === "Bills" && "💡"}

                      {expense.category === "Entertainment" && "🎬"}

                      {expense.category === "Other" && "📦"}

                    </span>


                    <div>

                      <h3>
                        {expense.title}
                      </h3>

                      <p>
                        {expense.category} • {expense.date}
                      </p>

                    </div>

                  </div>


                  <div className="expense-right">

                    <strong>
                      ₹
                      {Number(expense.amount).toLocaleString("en-IN")}
                    </strong>


                    <button
                      className="edit-button"
                      onClick={() =>
                        handleEdit(expense)
                      }
                    >
                      Edit
                    </button>


                    <button
                      className="delete-button"
                      onClick={() =>
                        handleDelete(expense.id)
                      }
                    >
                      Delete
                    </button>

                  </div>

                </>

              )}

            </div>

          ))}

        </div>

      )}

    </div>
  );
}

export default ExpenseList;