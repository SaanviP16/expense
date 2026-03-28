import { useState, useContext, useEffect } from "react";
import { ExpenseContext } from "../context/ExpenseContext";
import { useNavigate } from "react-router-dom";

export default function ExpenseForm({ selected, clearEdit }) {
  const { addExpense, editExpense } =
    useContext(ExpenseContext);

  const navigate = useNavigate();

  const [form, setForm] = useState({
    title: "",
    amount: "",
    category: "",
  });

  useEffect(() => {
    if (selected) setForm(selected);
  }, [selected]);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = (e) => {
    e.preventDefault();

    if (selected) {
      editExpense({
        ...form,
        amount: Number(form.amount),
      });
      clearEdit();
    } else {
      addExpense({
        ...form,
        id: Date.now(),
        amount: Number(form.amount),
      });
    }

    navigate("/");
  };

  return (
    <form className="card" onSubmit={handleSubmit}>
      <h3>{selected ? "Edit Expense" : "Add Expense"}</h3>

      <input
        name="title"
        value={form.title}
        placeholder="Title"
        onChange={handleChange}
      />

      <input
        name="amount"
        type="number"
        value={form.amount}
        placeholder="Amount"
        onChange={handleChange}
      />

      <select
        name="category"
        value={form.category}
        onChange={handleChange}
      >
        <option value="">Category</option>
        <option>Food</option>
        <option>Travel</option>
        <option>Shopping</option>
        <option>Bills</option>
      </select>

      <button>
        {selected ? "Update Expense" : "Add Expense"}
      </button>
    </form>
  );
}