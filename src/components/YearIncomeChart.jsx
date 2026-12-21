import { yearIncomeData } from "../JSON/Dashbord.json";
import { XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, LineChart, Line,Legend } from "recharts";
export default function YearIncomeChart({data}) {
  return (
    <div className="bg-white shadow-sm rounded-lg p-5 border border-gray-200 w-full overflow-hidden hover:bg-gray-100 cursor-pointer">
      <h2 className="text-sm font-bold ml-4 mt-2 gap-4">
        Yearly Income & Expense 
        <span className="text-xs ml-4 text-gray-500">12-month trend</span>
      </h2>
      <div className="text-gray-500 text-xs ml-4">
        <h3 ><span>INCOME YTD <span className="ml-3">EXPENSE YTD <span className="ml-3">NET</span></span></span></h3>
      </div>
      <div className="text-gray-500 text-xs ml-4">
        <h3 ><span className="text-green-400">$295,552 <span className="ml-8 text-red-400">$4,209,118 <span className="ml-6 text-red-400">$-3,913,566</span></span></span></h3>
      </div>
     <ResponsiveContainer width="100%" height={300} >
         <LineChart data={yearIncomeData}>
            <CartesianGrid strokeDasharray="3 3"/>
            <XAxis dataKey="month" />
            <YAxis />
            <Tooltip />
             <Legend />
            <Line dataKey="income"
            stroke="#299b72"
            strokeWidth={2}
            dot={{r:3}}
            />
            <Line dataKey="expenses"
            stroke="#c65b5b"
            strokeWidth={2}
            strokeDasharray="5 5"
            dot={{r:3}}
            />
           
         </LineChart>
     </ResponsiveContainer>
    </div>
  );
}
