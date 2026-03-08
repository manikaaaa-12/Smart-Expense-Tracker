from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3

# Flask app create
app = Flask(__name__)
CORS(app)

# Database connection
def get_db():
    conn = sqlite3.connect("expenses.db")
    conn.row_factory = sqlite3.Row
    return conn


# -------- LOGIN --------

@app.route("/login", methods=["POST"])
def login():
    try:
        data = request.get_json()

        email = data.get("email")
        password = data.get("password")

        conn = get_db()

        user = conn.execute(
            "SELECT * FROM users WHERE email=? AND password=?",
            (email, password)
        ).fetchone()

        conn.close()

        if user:
            return jsonify({"success": True})
        else:
            return jsonify({"success": False})

    except Exception as e:
        print("Login error:", e)
        return jsonify({"success": False})


# -------- ADD EXPENSE --------

@app.route("/add-expense", methods=["POST"])
def add_expense():

    data = request.get_json()

    conn = get_db()

    conn.execute(
        "INSERT INTO expenses (amount,category,description,date) VALUES (?,?,?,?)",
        (data["amount"], data["category"], data["description"], data["date"])
    )

    conn.commit()
    conn.close()

    return jsonify({"message": "expense added"})


# -------- GET EXPENSES --------

@app.route("/expenses")
def expenses():

    conn = get_db()

    rows = conn.execute("SELECT * FROM expenses").fetchall()

    conn.close()

    return jsonify([dict(r) for r in rows])


# -------- BUDGET STATUS --------

@app.route("/budget-status")
def budget_status():

    budget = request.args.get("budget", type=float)

    conn = get_db()

    total = conn.execute(
        "SELECT SUM(amount) as total FROM expenses"
    ).fetchone()["total"]

    conn.close()

    if total is None:
        total = 0

    alert = None

    if budget:
        if total >= budget:
            alert = "⚠️ Budget exceeded"
        elif total >= budget * 0.8:
            alert = "⚠️ 80% budget used"

    return jsonify({
        "total": total,
        "alert": alert
    })


# Run server
if __name__ == "__main__":
    app.run(debug=True)