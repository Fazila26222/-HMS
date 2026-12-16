import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBed } from "@fortawesome/free-solid-svg-icons";

export default function BedOccup({data}) {
  const {title, totalBeds, occupied, available, percentage} = data;
  return (
    <div className=' bg-white hover:bg-gray-100 cursor-pointer shadow-sm rounded-lg p-5 border border-gray-200'>
          <div className="text-gray-500 text-sm whitespace-nowrap">
           <h3> <FontAwesomeIcon icon={faBed} className="text-blue-600 p-1 rounded-lg bg-blue-200"/>
          <span className="ml-2">{title} <span className="text-blue-600 ml-10">54</span></span>  
           </h3>
           </div>
           <div>
            <h2 className='text-sm font-bold text-gray-900 mt-2 whitespace-nowrap'>
            {occupied} <span className="text-gray-400 text-xs">/{totalBeds}</span>
            </h2>
           </div>
           <div className="w-full bg-gray-200 rounded-full h-3">
            <div className="bg-blue-400 h-3 rounded-full mt-4" style={{width: `${percentage}%`}}>
            </div>
           </div>
           <div className="flex justify-between mt-3">
            <span className="text-gray-600 text-xs">{occupied} Occupied</span>
            <span className="text-gray-600 text-xs">{available} Available</span>
           </div>
        </div>
  )
}
