import { BarChart, Bar, XAxis, YAxis, Tooltip } from "recharts";

function YearlyBar({expenses}){

const data={}

expenses.forEach(e=>{
const y=e.date.slice(0,4)
data[y]=(data[y]||0)+Number(e.amount)
})

const chartData = Object.keys(data).map(y=>({
year:y,
amount:data[y]
}))

return(

<BarChart width={500} height={300} data={chartData}>
<XAxis dataKey="year"/>
<YAxis/>
<Tooltip/>
<Bar dataKey="amount" fill="#4f46e5"/>
</BarChart>

)

}

export default YearlyBar