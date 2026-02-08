import React, { useState, useEffect } from 'react';
import './App.css';
function App() {

  const [transactions, setTransactions] = useState([]);
  const [description, setDescription] = useState('');
  const [amount, setAmount] = useState('');
  const [type, setType] = useState('expense');
  const [category, setCategory] = useState('food');


  useEffect(() => {
    const savedTransactions = localStorage.getItem('transactions');
    if (savedTransactions) {
      setTransactions(JSON.parse(savedTransactions));
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('transactions', JSON.stringify(transactions));
  }, [transactions]);
  const balance = transactions.reduce((acc, transaction) => {
    return transaction.type === 'income' 
      ? acc + transaction.amount 
      : acc - transaction.amount;
  }, 0);

  const income = transactions
    .filter(transaction => transaction.type === 'income')
    .reduce((acc, transaction) => acc + transaction.amount, 0);


  const expense = transactions
    .filter(transaction => transaction.type === 'expense')
    .reduce((acc, transaction) => acc + transaction.amount, 0);


  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!description || !amount) {
      alert('Please fill in all fields');
      return;
    }

    const newTransaction = {
      id: Date.now(),
      description,
      amount: parseFloat(amount),
      type,
      category,
      date: new Date().toLocaleDateString()
    };

    setTransactions([newTransaction, ...transactions]);
  
    setDescription('');
    setAmount('');
    setType('expense');
    setCategory('food');
  };


  const deleteTransaction = (id) => {
    setTransactions(transactions.filter(transaction => transaction.id !== id));
  };

  return (
    <div className="App">
      <div className="container">
        <h1>Expense Tracker</h1>
        
        {/* Balance Display */}
        <div className="balance-container">
          <h2>Your Balance</h2>
          <h1>${balance.toFixed(2)}</h1>
        </div>

        {/* Income and Expense Display */}
        <div className="income-expense">
          <div className="income-box">
            <h3>Income</h3>
            <p>${income.toFixed(2)}</p>
          </div>
          <div className="expense-box">
            <h3>Expense</h3>
            <p>${expense.toFixed(2)}</p>
          </div>
        </div>

        {/* Add Transaction Form */}
        <div className="transaction-form">
          <h3>Add New Transaction</h3>
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label>Description</label>
              <input
                type="text"
                placeholder="Enter description..."
                value={description}
                onChange={(e) => setDescription(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label>Amount</label>
              <input
                type="number"
                placeholder="Enter amount..."
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                step="0.01"
              />
            </div>

            <div className="form-group">
              <label>Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                <option value="expense">Expense</option>
                <option value="income">Income</option>
              </select>
            </div>

            <div className="form-group">
              <label>Category</label>
              <select value={category} onChange={(e) => setCategory(e.target.value)}>
                <option value="food">Food</option>
                <option value="transport">Transport</option>
                <option value="entertainment">Entertainment</option>
                <option value="bills">Bills</option>
                <option value="shopping">Shopping</option>
                <option value="health">Health</option>
                <option value="salary">Salary</option>
                <option value="other">Other</option>
              </select>
            </div>

            <button type="submit" className="btn-submit">
              Add Transaction
            </button>
          </form>
        </div>

        {/* Transactions List */}
        <div className="transactions-list">
          <h3>Transaction History</h3>
          {transactions.length === 0 ? (
            <div className="no-transactions">
              <p>No transactions yet. Add your first transaction above!</p>
            </div>
          ) : (
            transactions.map(transaction => (
              <div 
                key={transaction.id} 
                className={`transaction-item ${transaction.type}`}
              >
                <div className="transaction-details">
                  <h4>{transaction.description}</h4>
                  <p>{transaction.category} • {transaction.date}</p>
                </div>
                <div className={`transaction-amount ${transaction.type}`}>
                  {transaction.type === 'income' ? '+' : '-'}
                  ${transaction.amount.toFixed(2)}
                </div>
                <button 
                  className="btn-delete"
                  onClick={() => deleteTransaction(transaction.id)}
                >
                  Delete
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default App;