import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Dashboard from "./pages/Dashboard";
import AddExpense from "./pages/AddExpense";
import Splitwise from "./pages/Splitwise";
import { ExpenseProvider } from "./context/ExpenseContext";
import "./App.css";   // ✅ make sure css imported

export default function App() {
  return (
    <ExpenseProvider>
      <BrowserRouter>
        <Navbar />

        {/* PAGE LAYOUT */}
        <div className="page">
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/add" element={<AddExpense />} />
            <Route path="/splitwise" element={<Splitwise />} />
          </Routes>
        </div>

      </BrowserRouter>
    </ExpenseProvider>
  );
}