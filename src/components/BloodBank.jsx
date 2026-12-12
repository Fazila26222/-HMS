import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDroplet, faHandHoldingMedical } from "@fortawesome/free-solid-svg-icons";

export default function SecondCard({data}) {
  const {title, groups, today, thisWeek} = data;
  return (
    <div className=' bg-white hover:bg-gray-100 cursor-pointer shadow-sm rounded-lg p-5 border border-gray-200'>
      <div className="text-gray-500 text-sm whitespace-nowrap">
       <h3> <FontAwesomeIcon icon={faDroplet} className="text-red-600 p-1 rounded-lg bg-red-200"/>
      <span className="ml-1">{title} <span><button className="text-green-600 ml-4">Inventory</button></span></span>  
       </h3></div>
       <div className="grid grid-cols-4 gap-3 mt-5">
          {groups.map((group) =>(
            <div key={group.type} className="text-center">
              <p className="text-sm text-gray-500">{group.type}</p>
              <h3 className={`text-x1 font-bold ${group.color}`}>{group.count}</h3>
            </div>
          ))}
       </div>
        <p className="text-gray-600 text-sm mt-4"><FontAwesomeIcon icon={faHandHoldingMedical} />Today{today}. This Week {thisWeek}</p>
    </div>
  );
}
