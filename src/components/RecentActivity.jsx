import { recentActivityData } from "../data/DashData";
export default function RecentActivity() {
  return (
    <div className=" bg-white mt-5 shadow-sm rounded-lg border border-gray-200 ">
      <div className="p-4">
        <h2 className="text-lg font-bold">Recent Activity</h2>
      </div>
      {/* table */}
      <div>
        <table className="w-full text-sm">
          <thead className="bg-gray-100">
            <tr>
              <th>User</th>
              <th>Action</th>
              <th>Detail</th>
              <th>Module</th>
              <th>Amount</th>
              <th>Time</th>
            </tr>
          </thead>
          <tbody>
            {recentActivityData.map((item) => (
              <tr key={item.id} className=" hover:bg-gray-100 cursor-pointer">
                <td className="px-3 py-3">{item.user}</td>
                <td className="px-3 py-3">{item.action}</td>
                <td className="px-3 py-3">{item.detail}</td>
                <td className="px-3 py-3">
                  <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded-full text-xs">
                    {item.module}
                  </span>
                </td>
                <td className="px-3 py-3">{item.amount}</td>
                <td className="px-3 py-3">{item.time}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
