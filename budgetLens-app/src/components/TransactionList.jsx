function TransactionList({transactions}){
    return (
        <>
            {transactions.map((transaction, index) => {
                return (
                    <div key={index}>
                        <p>{transaction.description}</p>
                        <p>{transaction.amount}</p>
                        <p>{transaction.type}</p>
                        <p>{transaction.category}</p>
                    </div>
                )
            })}
        </>
    )
}

export default TransactionList;