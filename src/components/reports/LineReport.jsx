import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import reportChart from "../../JSON/reportChart.json";

export default function LineReport() {
  return (
    <div className="bg-white p-4 rounded-lg shadow-sm mt-4 hover:bg-gray-100">
        <h2 className="text-gray-800 mb-4 font-bold">
            Montly patinet overviw
        </h2>
        <div className="w-full h-100">
            <ResponsiveContainer width="100%" height="100%">
                <LineChart data={reportChart.monuthlyPatient}>
                   <CartesianGrid 
                   strokeDasharray="3 3"/>
                   <XAxis dataKey="month"/>
                   <YAxis />
                   <Tooltip />
                   <Line 
                   type={"monotone"}
                   dataKey="patient"
                   stroke="#2563eb"
                   strokeWidth={3}
                   dot={{r :4}}
                   activeDot ={{r:6}}
                   />
                </LineChart>
            </ResponsiveContainer>
        </div>
        </div>
  );
}
