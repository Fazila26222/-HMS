import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar, faCapsules, faTriangleExclamation } from "@fortawesome/free-solid-svg-icons";

export default function SecondCard({data}) {
  const {title, belowReorder, critical, expiring, days} = data;
  return (
    <div className=' bg-white hover:bg-gray-100 cursor-pointer shadow-sm rounded-lg p-5 border border-gray-200'>
      <div className="text-gray-500 text-sm whitespace-nowrap">
       <h3> <FontAwesomeIcon icon={faCapsules} className="text-blue-600 p-1 rounded-lg bg-blue-200"/>
      <span className="ml-2">{title} <span><button className="text-blue-600 ml-4">Manage</button></span></span>  
       </h3></div>
      
       <h2 className='text-sm font-bold text-gray-900 mt-2 whitespace-nowrap'>
        {belowReorder}
        </h2>
        <p className="text-gray-600 text-sm">items below reorder.{critical}Critical</p>
        <p className="text-gray-600 text-sm whitespace-nowrap"><FontAwesomeIcon icon={faTriangleExclamation}/>{expiring}medicines expiring in {days}Days</p>
    </div>
  );
}
