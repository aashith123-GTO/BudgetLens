import {useState, useEffect} from 'react';
import TransactionForm from './components/TransactionForm';
import TransactionList from './components/TransactionList';
import Balance from './components/Balance';
import './App.css';


function App(){
const [transactions, setTransactions] = useState(() => {
  const saved = localStorage.getItem('transactions')
  return saved ? JSON.parse(saved) : []
})

  useEffect(() => {
  localStorage.setItem('transactions', JSON.stringify(transactions))
}, [transactions])


  const [isDarkMode, setIsDarkMode]=useState(false);


  const addTransactions=(newTransaction)=>{
    setTransactions(prev=>
      [...prev,{id:Date.now(), ...newTransaction}]
    )
  }

  const deleteTransaction=(id)=>{
    setTransactions(prev=>
      prev.filter((transaction)=>transaction.id!==id)
    )
  }


return(
  
    <div className={isDarkMode ? 'dark-mode' : 'light-mode'}>
      <button className="toggle" onClick={()=>setIsDarkMode(!isDarkMode)}>
        {isDarkMode ? 'Light Mode' : 'Dark Mode'}
      </button>
   
    

    <h1>BudgetLens</h1>
    <p>Transaction:{transactions.length}</p>


  <div className="transform">
    <TransactionForm addTransactions={addTransactions} />
    <TransactionList transactions={transactions} deleteTransaction={deleteTransaction} />
    <Balance transactions={transactions} />
  </div>
  </div>
 

)
}
export default App;