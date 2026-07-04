function TransactionList({transactions,deleteTransaction}){
    return (
        <>
            {transactions.map((transaction, index) => {
                return (
                    <div key={transaction.id} className="transaction">
                        <p>{transaction.description}</p>
                        <p>{transaction.amount}</p>
                        <p>{transaction.type}</p>
                        <p>{transaction.category}</p>
                        
                        <button onClick={()=>deleteTransaction(transaction.id)}>Delete</button>
                    </div>
                )
            })}

        </>
    )
}

export default TransactionList;