import { useContext, useState } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import ExpenseForm from "./ExpenseForm";

export default function ExpenseList({ expenses }) {
  const { deleteExpense } = useContext(ExpenseContext);
  const [editItem, setEditItem] = useState(null);

  return (
    <>
      {editItem && (
        <ExpenseForm
          selected={editItem}
          clearEdit={() => setEditItem(null)}
        />
      )}

      <div className="card">
        <h3>Expenses</h3>

        {expenses.map((e) => (
          <div key={e.id} className="expense-row">
            <span>{e.title}</span>
            <span>{e.category}</span>
            <span>₹{e.amount}</span>

          
            <div className="action-buttons">
              <button
                className="edit-btn"
                onClick={() => setEditItem(e)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteExpense(e.id)}
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </>
  );
}