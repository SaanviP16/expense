export default function SummaryCard({ total, count }) {
  return (
    <div className="summary">
      <div>
        <h4>Total Expenses</h4>
        <p>₹{total}</p>
      </div>

      <div>
        <h4>Entries</h4>
        <p>{count}</p>
      </div>
    </div>
  );
}