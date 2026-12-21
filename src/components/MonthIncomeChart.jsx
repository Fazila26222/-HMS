import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { monthIncomeData } from "../JSON/Dashbord.json";
export default function MonthIncomeChart({data}) {
  const totalIncome = monthIncomeData.reduce(
    (total, item) => total + item.value,
    0,
  );
  return (
    <div className="bg-white w-full overflow-hidden hover:bg-gray-100 cursor-pointer shadow-sm rounded-lg p-5 border border-gray-200">
      <h2 className="text-lg font-semibold mb-5">Monthly Income Overview</h2>
      <div className="flex items-center gap-4 flex-wrap">
        <div className="relative w-1/2 h-64">
          <ResponsiveContainer width="100%" height="100%">
            <PieChart>
              <Pie
                data={monthIncomeData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={60}
                outerRadius={95}
                paddingAngle={2}
              >
                {monthIncomeData.map((item, index) => (
                  <Cell key={index} fill={item.color} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
          <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
            <h3 className="text-x1 font-bold">${totalIncome.toLocaleString()}</h3>
            <span className="text-xs text-gray-400">TOTAL INCOME</span>
          </div>
        </div>
        <div className="flex-1 space-y-3">
          {monthIncomeData.map((item, index) =>{
            const percentage = Math.round(
              (item.value / totalIncome) *100
            );
            return(
              <div key={index}
              className="flex items-center justify-between text-sm"
              >
                <div className="flex items-center gap-2">
                  <span className="w-3 h-3 rounded-sm"
                  style={{backgroundColor:item.color}}
                  />
                  <span className="font-medium">{item.name}</span>
                </div>
                 <span className="text-gray-500">{percentage}%</span>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
