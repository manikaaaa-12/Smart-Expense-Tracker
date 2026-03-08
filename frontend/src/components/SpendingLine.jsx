import { LineChart, Line, XAxis, YAxis, Tooltip } from "recharts";

function SpendingLine({expenses}){

const data={}

expenses.forEach(e=>{
data[e.date]=(data[e.date]||0)+Number(e.amount)
})

const chartData = Object.keys(data).map(k=>({
date:k,
amount:data[k]
}))

return(

<LineChart width={450} height={300} data={chartData}>
<XAxis dataKey="date"/>
<YAxis/>
<Tooltip/>
<Line type="monotone" dataKey="amount" stroke="#4f46e5" strokeWidth={3}/>
</LineChart>

)

}

export default SpendingLine