import { useState } from "react";

function ExpenseForm({ onExpenseAdded }) {
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("Food");
  const [date, setDate] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newExpense = {
      title: title,
      amount: Number(amount),
      category: category,
      date: date
    };

    try {
      const response = await fetch(`${import.meta.env.VITE_API_URL}/expenses`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(newExpense)
      });

      const data = await response.json();

      if (response.ok) {
        console.log("Expense added:", data);

        // Clear form
        setTitle("");
        setAmount("");
        setCategory("Food");
        setDate("");

        // Tell App that a new expense was added
        onExpenseAdded();
      } else {
        console.log("Failed to add expense");
      }

    } catch (error) {
      console.log("Error:", error);
    }
  };

  return (
    <div className="form-container">

      <div className="form-header">
        <h2>Add New Expense</h2>

        <p>
          Enter your expense details below.
        </p>
      </div>


      <form onSubmit={handleSubmit}>

        <div className="form-group">

          <label>
            Expense Title
          </label>

          <input
            type="text"
            placeholder="e.g. Lunch, Bus ticket"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
          />

        </div>


        <div className="form-row">

          <div className="form-group">

            <label>
              Amount
            </label>

            <input
              type="number"
              placeholder="₹ 0"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />

          </div>


          <div className="form-group">

            <label>
              Category
            </label>

            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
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

          </div>

        </div>


        <div className="form-group">

          <label>
            Date
          </label>

          <input
            type="date"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
          />

        </div>


        <button
          type="submit"
          className="submit-button"
        >
          Add Expense
        </button>

      </form>

    </div>
  );
}

export default ExpenseForm;