import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import reportChart from "../../JSON/reportChart.json";

export default function PieReport() {
    const color = ["#2563eb", "#60a5fa"];
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm mt-4 hover:bg-gray-100">
      <h2 className="text-gray-800 mb-4 font-bold">Patinet Distribution</h2>
      <div className="w-full h-100">
        <ResponsiveContainer width="100%" height="100%">
            <PieChart>
                <Pie data= {reportChart.patientType}
                dataKey ="value"
                nameKey ="name"
                cx="50%"
                cy = "50%"
                outerRadius ="100"
                label>
                
                 
                 {reportChart.patientType.map((enter, index)=>(
                    <Cell key={enter.name}
                    fill={color[index % color.length]}
                    />
                 ))}
                </Pie>
                <Tooltip />
                <Legend />
            </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
