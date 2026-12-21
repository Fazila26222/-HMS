import { IncomeModuleData } from "../JSON/Dashbord.json";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
export default function IncomeByModule({data}) {
    console.log(IncomeModuleData);
  return (
    <div className="bg-white rounded-lg shadow-lg border border-gray-200">
        <div className="p-4">
            <h2 className="text-lg">Income By Module . Dec 2026 </h2>
        </div>
        <div className="border border-gray-100">
            
            {IncomeModuleData.map ((item) => (
                <div key={item.id} className="mb-5 mt-5">
                    <div className="flex mb-2 justify-between items-center hover:bg-gray-100 cursor-pointer" >
                        <div className="gap-4">
                            <FontAwesomeIcon icon={item.icon}
                             className="text-blue-400 bg-blue-100 px-3 py-3 rounded-lg ml-4 hover:text-blue-500 hover:bg-blue-300"/>
                        </div>
                        <span className="text-sm font-bold px-2 py3">{item.name}</span>
                        <span className="text-sm px-3 py-3">{item.amount}</span>
                        <span className="text-sm px-3 py-3">{item.percentage}</span>
                        <span className="text-sm px-3 py-3 mr-2">{item.total}</span>
                    </div>
                </div>
            ))}
        </div>
    </div>
  )
}
