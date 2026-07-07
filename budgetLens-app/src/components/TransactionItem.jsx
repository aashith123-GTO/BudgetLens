function TransactionItem({ transaction, deleteTransaction }) {
    return (
     <div className="transaction">
    <p>{transaction.description}</p>
    <p>{transaction.amount}</p>
    <p>{transaction.type}</p>
    <p>{transaction.category}</p>
    <button onClick={()=>deleteTransaction(transaction.id)}>Delete</button>
</div>
    )
}

export default TransactionItem;