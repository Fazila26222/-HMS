import { Link } from "react-router-dom";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faDroplet, faHandHoldingMedical } from "@fortawesome/free-solid-svg-icons";

export default function SecondCard({ data }) {
  const { title, groups, today, thisWeek } = data;
  const bags = JSON.parse(localStorage.getItem("bbBags") || "[]");

  return (
    <div className="bg-white hover:bg-gray-100 shadow-sm rounded-lg p-5 border border-gray-200">
      <h3 className="text-gray-500 text-sm whitespace-nowrap">
        <FontAwesomeIcon icon={faDroplet} className="text-red-600 p-1 rounded-lg bg-red-200" />
        <span className="ml-1">{title}</span>
        <Link to="/bloodbank" className="text-blue-600 ml-4">Inventory</Link>
      </h3>
      <div className="grid grid-cols-4 gap-3 mt-5">
        {groups.map((group) => (
          <div key={group.type} className="text-center">
            <p className="text-sm text-gray-500">{group.type}</p>
            <h3 className={`text-xl font-bold ${group.color}`}>
              {bags.filter((b) => b.group === group.type).length}
            </h3>
          </div>
        ))}
      </div>
      <p className="text-gray-600 text-sm mt-4">
        <FontAwesomeIcon icon={faHandHoldingMedical} /> Today {today}. This Week {thisWeek}
      </p>
    </div>
  );
}