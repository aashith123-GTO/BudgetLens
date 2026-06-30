import {useState} from "react";
function TransactionForm({addTransactions}){
    
      const [formData,setFormData]=useState({
        amount:'',
        description:'',
        category:'',
        type:'expense'
      
      })

      const handleChange=(e)=>{
        const {name,value}=e.target;
        setFormData(prev=>({
            ...prev,[name]:value
        }))
      }



      const handleSubmit=(e)=>{
        e.preventDefault()
        addTransactions(formData);
        setFormData({ amount: '', description: '', category: '', type: 'expense' })
      }


   
      return (
        <>
<form className="form" onSubmit={handleSubmit}>
        <input 
            type="text" 
            name="description"
            value={formData.description} 
            onChange={handleChange} 
/>

        <input 
            type="text" 
            name="category"
            value={formData.category} 
            onChange={handleChange} 



/>

        <input 
            type="number"
            name="amount"
            value={formData.amount}
            onChange={handleChange}
/>

        <select name="type" value={formData.type} onChange={handleChange}>
        <option value="income">Income</option>
        <option value="expense">Expense</option>
        </select>


        <button type="submit">Submit</button>
</form>
                    </>


      )
}

export default TransactionForm;