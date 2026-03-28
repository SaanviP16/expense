import { useContext, useMemo } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import ExpenseList from "../components/ExpenseList";

export default function Dashboard() {
  const { expenses, loading } =
    useContext(ExpenseContext);

  const total = useMemo(
    () =>
      expenses.reduce((sum, e) => sum + e.amount, 0),
    [expenses]
  );

  
  const categoryTotal = useMemo(() => {
    const result = {};

    expenses.forEach((e) => {
      result[e.category] =
        (result[e.category] || 0) + e.amount;
    });

    return result;
  }, [expenses]);

  if (loading) return <p>Loading...</p>;

  return (
    <div className="dashboard">
      <div className="summary">
        <h3>Total Expense : ₹{total}</h3>

        <h3>Category Wise</h3>

        {Object.entries(categoryTotal).map(
          ([cat, amt]) => (
            <p key={cat}>
              {cat} : ₹{amt}
            </p>
          )
        )}
      </div>

      <ExpenseList expenses={expenses} />
    </div>
  );
}