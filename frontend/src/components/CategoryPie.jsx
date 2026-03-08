import { PieChart, Pie, Cell, Tooltip } from "recharts";

function CategoryPie({expenses}){

const data={}

expenses.forEach(e=>{
data[e.category]=(data[e.category]||0)+Number(e.amount)
})

const chartData = Object.keys(data).map(k=>({
name:k,
value:data[k]
}))

const colors=["#4f46e5","#22c55e","#f97316","#06b6d4","#e11d48"]

return(

<PieChart width={400} height={300}>

<Pie data={chartData} dataKey="value" nameKey="name" outerRadius={100}>
{chartData.map((entry,index)=>(
<Cell key={index} fill={colors[index % colors.length]}/>
))}
</Pie>

<Tooltip/>

</PieChart>

)

}

export default CategoryPie