import { Link } from "react-router-dom";

export default function Navbar() {
  return (
    <nav className="nav">
      <h2>Expense Tracker</h2>

      <div>
        <Link to="/">Dashboard</Link>
        <Link to="/add">Add Expense</Link>
        <Link to="/splitwise">Splitwise</Link> 
      </div>
    </nav>
  );
}