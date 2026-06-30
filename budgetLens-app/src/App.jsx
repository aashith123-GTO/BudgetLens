import {useState} from 'react';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
function App(){
  const [transactions,setTransactions]=useState([]);

  const addTransactions=(newTransaction)=>{
    setTransactions(prev=>
      [...prev, newTransaction]
    )
  }


return(
  <div className="Transaction">
    <h1>BudgetLens</h1>
    <p>Transaction:{transactions.length}</p>


  <div className="transform">
    <TransactionForm addTransactions={addTransactions} />
    <TransactionList transactions={transactions} setTransactions={setTransactions} />
  </div>
  </div>

)
}
export default App;