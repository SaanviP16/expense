import { useState } from "react";

export default function Splitwise() {
  const [friends, setFriends] = useState(["You"]);
  const [friendName, setFriendName] = useState("");

  const [payer, setPayer] = useState("You");
  const [amount, setAmount] = useState("");
  const [participants, setParticipants] = useState([]);
  const [bills, setBills] = useState([]);

 
  const addFriend = () => {
    if (friendName && !friends.includes(friendName)) {
      setFriends([...friends, friendName]);
      setFriendName("");
    }
  };

  
  const handleParticipant = (e, friend) => {
    if (e.target.checked) {
      setParticipants([...participants, friend]);
    } else {
      setParticipants(participants.filter((p) => p !== friend));
    }
  };

  
  const saveBill = () => {
    if (!amount || participants.length === 0) return;

    const split = amount / participants.length;

    const newBill = {
      payer,
      amount,
      participants,
      split,
    };

    setBills([...bills, newBill]);
    setAmount("");
    setParticipants([]);
  };

  return (
    <div className="page">
      
      
      <div className="card">
        <h3>Add Friend</h3>

        <input
          type="text"
          placeholder="Enter friend name"
          value={friendName}
          onChange={(e) => setFriendName(e.target.value)}
        />

        <button onClick={addFriend}>Add</button>

        <h4>Friends:</h4>
        {friends.map((f, i) => (
          <span key={i}>{f}</span>
        ))}

        <h3>Add Bill</h3>

        <select value={payer} onChange={(e) => setPayer(e.target.value)}>
          {friends.map((f, i) => (
            <option key={i}>{f}</option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Amount"
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

       <h4>Select Participants</h4>

{friends.map((friend, index) => (
  <label key={index} className="checkbox-row">
    <input
      type="checkbox"
      checked={participants.includes(friend)}
      onChange={(e) => handleParticipant(e, friend)}
    />
    {friend}
  </label>
))}

        <button onClick={saveBill}>Save Bill</button>
      </div>

      {/* RIGHT SIDE */}
      <div className="card">
        <h3>Split Summary</h3>

        {bills.map((bill, i) => (
          <div key={i}>
            <p>
              <strong>{bill.payer}</strong> paid ₹{bill.amount}
            </p>

            {bill.participants.map((p, index) => (
              p !== bill.payer && (
                <p key={index}>
                  {p} owes ₹{bill.split.toFixed(2)}
                </p>
              )
            ))}

            <hr />
          </div>
        ))}
      </div>

    </div>
  );
}