import TransactionItem from './TransactionItem';
function TransactionList({transactions, deleteTransaction}){
    return (
        <>
            {transactions.map((transaction) => (
                <TransactionItem 
                    key={transaction.id}
                    transaction={transaction} 
                    deleteTransaction={deleteTransaction} 
                />
            ))}
        </>
    )
}
export default TransactionList;