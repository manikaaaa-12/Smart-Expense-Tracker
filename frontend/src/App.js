import { useEffect, useState } from "react";
import CategoryPie from "./components/CategoryPie";
import SpendingLine from "./components/SpendingLine";
import YearlyBar from "./components/YearlyBar";
import "./App.css";

function App(){

const [expenses,setExpenses] = useState([])
const [darkMode,setDarkMode] = useState(false)
const [page,setPage] = useState("dashboard")

const [amount,setAmount] = useState("")
const [category,setCategory] = useState("")
const [description,setDescription] = useState("")
const [date,setDate] = useState("")

const [month,setMonth] = useState("")

const [debts,setDebts] = useState([])
const [person,setPerson] = useState("")
const [money,setMoney] = useState("")


const fetchExpenses=()=>{
fetch("http://127.0.0.1:5000/expenses")
.then(res=>res.json())
.then(data=>setExpenses(data))
}

useEffect(()=>{
fetchExpenses()
},[])


const addExpense=()=>{

fetch("http://127.0.0.1:5000/add-expense",{
method:"POST",
headers:{
"Content-Type":"application/json"
},
body:JSON.stringify({
amount,
category,
description,
date
})
})
.then(()=>{
setAmount("")
setCategory("")
setDescription("")
setDate("")
fetchExpenses()
})

}


const filteredExpenses = month
? expenses.filter(e => e.date.startsWith(month))
: expenses


const total = filteredExpenses.reduce((sum,e)=>sum+Number(e.amount),0)


const getInsight=()=>{

if(filteredExpenses.length===0) return "No data yet"

const totals={}
filteredExpenses.forEach(e=>{
totals[e.category]=(totals[e.category]||0)+Number(e.amount)
})

const top = Object.keys(totals).reduce((a,b)=>
totals[a]>totals[b]?a:b
)

return `You spend most on ${top}`

}


return(

<div className={darkMode ? "layout dark" : "layout"}>

{/* SIDEBAR */}

<div className="sidebar">

<h2>💸 Finance</h2>

<ul>

<li onClick={()=>setPage("dashboard")}>
Dashboard
</li>

<li onClick={()=>setPage("history")}>
Previous History
</li>

<li onClick={()=>setPage("borrow")}>
Borrowed / Lent
</li>

<li onClick={()=>setPage("tips")}>
How To Spend Less
</li>

</ul>

</div>


{/* MAIN */}

<div className="main">


{/* DASHBOARD */}

{page==="dashboard" && (

<>

<div className="topbar">

<h1>Expense Dashboard</h1>

<div>

<input
type="month"
value={month}
onChange={e=>setMonth(e.target.value)}
/>

<button
className="toggle"
onClick={()=>setDarkMode(!darkMode)}
>
{darkMode ? "☀ Light" : "🌙 Dark"}
</button>

</div>

</div>


{/* ANALYTICS CARDS */}

<div className="cards">

<div className="card blue">
<h3>Total Expenses</h3>
<h2>₹{total}</h2>
</div>

<div className="card green">
<h3>Transactions</h3>
<h2>{filteredExpenses.length}</h2>
</div>

<div className="card orange">
<h3>Categories</h3>
<h2>{new Set(filteredExpenses.map(e=>e.category)).size}</h2>
</div>

</div>


{/* ADD EXPENSE */}

<div className="panel">

<h3>Add Expense</h3>

<input
placeholder="Amount"
value={amount}
onChange={e=>setAmount(e.target.value)}
/>

<input
placeholder="Category"
value={category}
onChange={e=>setCategory(e.target.value)}
/>

<input
placeholder="Description"
value={description}
onChange={e=>setDescription(e.target.value)}
/>

<input
type="date"
value={date}
onChange={e=>setDate(e.target.value)}
/>

<button onClick={addExpense}>
Add Expense
</button>

</div>


{/* AI INSIGHT */}

<div className="panel">

<h3>AI Insight</h3>

<p>{getInsight()}</p>

</div>


{/* CHARTS */}

<div className="charts">

<div className="panel">

<h3>Monthly Expenses</h3>

<SpendingLine expenses={filteredExpenses}/>

</div>

<div className="panel">

<h3>Expense Breakdown</h3>

<CategoryPie expenses={filteredExpenses}/>

</div>

</div>


{/* YEARLY */}

<div className="panel">

<h3>Yearly Spending</h3>

<YearlyBar expenses={expenses}/>

</div>

</>

)}



{/* HISTORY PAGE */}

{page==="history" && (

<div className="panel">

<h2>Expense History</h2>

<table>

<thead>

<tr>
<th>Date</th>
<th>Amount</th>
<th>Category</th>
<th>Description</th>
</tr>

</thead>

<tbody>

{expenses.map(e=>(
<tr key={e.id}>
<td>{e.date}</td>
<td>₹{e.amount}</td>
<td>{e.category}</td>
<td>{e.description}</td>
</tr>
))}

</tbody>

</table>

</div>

)}



{/* BORROW PAGE */}

{page==="borrow" && (

<div className="panel">

<h2>Borrowed / Lent Money</h2>

<input
placeholder="Person name"
onChange={e=>setPerson(e.target.value)}
/>

<input
placeholder="Amount"
onChange={e=>setMoney(e.target.value)}
/>

<button
onClick={()=>setDebts([...debts,{person,money}])}
>
Add
</button>

<ul>

{debts.map((d,i)=>(
<li key={i}>
{d.person} : ₹{d.money}
</li>
))}

</ul>

</div>

)}



{/* TIPS PAGE */}

{page==="tips" && (

<div className="panel">

<h2>How To Spend Less</h2>

<ul>

<li>Track daily expenses</li>
<li>Avoid frequent food delivery</li>
<li>Set monthly budget</li>
<li>Use public transport</li>
<li>Review spending weekly</li>

</ul>

</div>

)}


</div>

</div>

)

}

export default App