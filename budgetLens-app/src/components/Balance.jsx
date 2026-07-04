function Balance({transactions}){
    const totalBalance=transactions.reduce((acc,transaction)=>{
        if(transaction.type==='income'){
            return acc+parseFloat(transaction.amount)
        }else if(transaction.type==='expense'){
            return acc-parseFloat(transaction.amount)
        }
        return acc
    }, 0)
    return <p>Balance: ${totalBalance.toFixed(2)}</p>
}

export default Balance;