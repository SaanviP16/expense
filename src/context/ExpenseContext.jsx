
    import { createContext, useState } from "react";

export const ExpenseContext = createContext();

export const ExpenseProvider = ({ children }) => {

  
  const [expenses, setExpenses] = useState([]);

  const addExpense = (expense) => {
    setExpenses((prev) => [...prev, expense]);
  };

  const deleteExpense = (id) => {
    setExpenses((prev) => prev.filter((e) => e.id !== id));
  };

  const editExpense = (updatedExpense) => {
    setExpenses((prev) =>
      prev.map((e) =>
        e.id === updatedExpense.id ? updatedExpense : e
      )
    );
  };

 
  const [friends, setFriends] = useState(["You"]);
  const [bills, setBills] = useState([]);

  const addFriend = (name) => {
    if (name && !friends.includes(name)) {
      setFriends((prev) => [...prev, name]);
    }
  };

  const addBill = (bill) => {
    setBills((prev) => [...prev, bill]);
  };

  return (
    <ExpenseContext.Provider
      value={{
       
        expenses,
        addExpense,
        deleteExpense,
        editExpense,

       
        friends,
        addFriend,
        bills,
        addBill,
      }}
    >
      {children}
    </ExpenseContext.Provider>
  );
};