import {
  faBed,
  faCapsules,
  faDroplet,
  faFileInvoice,
  faFlask,
  faMoneyBill,
  faStethoscope,
} from "@fortawesome/free-solid-svg-icons";
import { IncomeModuleData } from "../JSON/Dashbord.json";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
export default function IncomeByModule({ data }) {
  const icons = {
    faFlask,
    faMoneyBill,
    faDroplet,
    faFileInvoice,
    faBed,
    faStethoscope,
    faCapsules,
  };
  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200">
      <div className="p-4 bg-blue-500 rounded-lg">
        <h2 className="text-white">Income By Module . Dec 2026 </h2>
      </div>
      <div className="grid grid-cols-[1.5fr_1fr_1fr_1fr] items-center px-3 py-4 text-gray-700 font-bold">
        <span>Module</span>
        <span>Income</span>
        <span>Share</span>
        <span>Last Month</span>
      </div>
      <div className="border border-gray-100">
        {IncomeModuleData.map((item) => (
          <div
            key={item.id}
            className="grid grid-cols-[1.5fr_1fr_1fr_1fr] items-center px-3 py-4 border-b border-gray-100 hover:bg-gray-50 "
          >
            <div className="flex items-center gap-3">
              <FontAwesomeIcon
                icon={icons[item.icon]}
                className="text-blue-400 bg-blue-100 px-3 py-3 rounded-lg ml-2 hover:text-blue-500 hover:bg-blue-300"
              />
              <span className="text-sm text-gray-700">{item.name}</span>
            </div>
            <span className="text-sm text-gray-600">{item.amount}</span>
            <span className="text-sm text-gray-600">{item.percentage}</span>
            <span className="text-sm text-gray-600">{item.total}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
