import { recentActivityData } from "../JSON/Dashbord.json";
export default function RecentActivity({data}) {
  return (
    <div className=" bg-white mt-5 shadow-sm rounded-lg border border-gray-200 ">
      <div className="p-4">
        <h2 className="text-lg font-bold">Recent Activity</h2>
      </div>
      {/* table */}
      <div className="w-full overflow-x-auto ">
        <table className="w-full text-sm min-w-[750px]">
          <thead className="bg-gray-100">
            <tr>
              <th className="px-3 py-3 whitespace-nowrap">User</th>
              <th className="px-3 py-3 whitespace-nowrap">Action</th>
              <th className="px-3 py-3 whitespace-nowrap">Detail</th>
              <th className="px-3 py-3 whitespace-nowrap">Module</th>
              <th className="px-3 py-3 whitespace-nowrap">Amount</th>
              <th className="px-3 py-3 whitespace-nowrap">Time</th>
            </tr>
          </thead>
          <tbody>
            {recentActivityData.map((item) => (
              <tr key={item.id} className=" hover:bg-gray-100 cursor-pointer text-center">
                <td className="px-3 py-3 whitespace-nowrap">{item.user}</td>
                <td className="px-3 py-3 whitespace-nowrap">{item.action}</td>
                <td className="px-3 py-3 whitespace-nowrap">{item.detail}</td>
                <td className="px-3 py-3 whitespace-nowrap">
                  <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs">
                    {item.module}
                  </span>
                </td>
                <td className="px-3 py-3 whitespace-nowrap">{item.amount}</td>
                <td className="px-3 py-3 whitespace-nowrap">{item.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
