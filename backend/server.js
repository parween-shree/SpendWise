const express = require("express");
const cors = require("cors");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());

const PORT = process.env.PORT || 5000;

const FILE = __dirname + "/expenses.json";


// ================================
// HOME ROUTE
// ================================

app.get("/", (req, res) => {
    res.send("SpendWise Backend is Running!");
});


// ================================
// GET - Get all expenses
// ================================

app.get("/expenses", (req, res) => {

    const data = fs.readFileSync(FILE, "utf-8");

    const expenses = JSON.parse(data);

    res.json(expenses);
});


// ================================
// POST - Add a new expense
// ================================

app.post("/expenses", (req, res) => {

    const data = fs.readFileSync(FILE, "utf-8");

    const expenses = JSON.parse(data);


    const newExpense = {

        id: Date.now(),

        title: req.body.title,

        amount: req.body.amount,

        category: req.body.category,

        date: req.body.date

    };


    expenses.push(newExpense);


    fs.writeFileSync(
        FILE,
        JSON.stringify(expenses, null, 2)
    );


    res.json({

        message: "Expense added successfully",

        expense: newExpense

    });

});


// ================================
// PUT - Update an expense
// ================================

app.put("/expenses/:id", (req, res) => {

    const data = fs.readFileSync(FILE, "utf-8");

    const expenses = JSON.parse(data);


    const id = Number(req.params.id);


    const expenseIndex = expenses.findIndex(
        (expense) => expense.id === id
    );


    if (expenseIndex === -1) {

        return res.status(404).json({

            message: "Expense not found"

        });

    }


    expenses[expenseIndex] = {

        id: id,

        title: req.body.title,

        amount: req.body.amount,

        category: req.body.category,

        date: req.body.date

    };


    fs.writeFileSync(
        FILE,
        JSON.stringify(expenses, null, 2)
    );


    res.json({

        message: "Expense updated successfully",

        expense: expenses[expenseIndex]

    });

});


// ================================
// DELETE - Delete an expense
// ================================

app.delete("/expenses/:id", (req, res) => {

    const data = fs.readFileSync(FILE, "utf-8");

    const expenses = JSON.parse(data);


    const id = Number(req.params.id);


    const newExpenses = expenses.filter(
        (expense) => expense.id !== id
    );


    if (newExpenses.length === expenses.length) {

        return res.status(404).json({

            message: "Expense not found"

        });

    }


    fs.writeFileSync(
        FILE,
        JSON.stringify(newExpenses, null, 2)
    );


    res.json({

        message: "Expense deleted successfully"

    });

});


// ================================
// START SERVER
// ================================

app.listen(PORT, () => {

    console.log(
        `SpendWise Backend running on port ${PORT}`
    );

});