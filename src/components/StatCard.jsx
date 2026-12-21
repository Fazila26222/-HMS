import { ResponsiveContainer, AreaChart , Area } from "recharts";
export default function StatCard({titel, number , description, chartColor, chartData, data}) {
  return (
    <div className=' bg-white hover:bg-gray-100 cursor-pointer shadow-sm rounded-lg p-5 border border-gray-200'>
       <div>
        <h3 className='text-gray-500 ml-3 text-sm whitespace-nowrap' >{titel}</h3>
        <h2 className='text-2xl font-bold ml-3 text-gray-900 mt-2 whitespace-nowrap'>{number}</h2>
        <p  className='text-gray-500 text-sm ml-3 mt-1 whitespace-nowrap'>{description}</p>
       </div>
       <div className="w-full h-12 mt-4">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={chartData}>
          <Area 
          type="monotone"
          dataKey="value"
          stroke ={chartColor}
          fill={chartColor}
          fillOpacity={0.15}
          strokeWidth={2}
          />
          </AreaChart>
        </ResponsiveContainer>
       </div>
    </div>
  );
}
