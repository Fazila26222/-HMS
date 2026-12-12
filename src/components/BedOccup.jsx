import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBed } from "@fortawesome/free-solid-svg-icons";

export default function BedOccup({data}) {
  const {title, totalBeds, occupied, available, percentage} = data;
  return (
    <div className=' bg-white hover:bg-gray-100 cursor-pointer shadow-sm rounded-lg p-5 border border-gray-200'>
          <div className="text-gray-500 text-sm whitespace-nowrap">
           <h3> <FontAwesomeIcon icon={faBed} className="text-green-600 p-1 rounded-lg bg-green-200"/>
          <span className="ml-1">{title} <span className="text-green-600 ml-10">54</span></span>  
           </h3>
           </div>
           <div>
            <h2 className='text-sm font-bold text-gray-900 mt-2 whitespace-nowrap'>
            {occupied} <span className="text-gray-700">/{totalBeds}</span>
            </h2>
           </div>
           <div className="w-full bg-gray-200 rounded-full h-3">
            <div className="bg-green-500 h-3 rounded-full" style={{width: `${percentage}%`}}>
            </div>
           </div>
           <div className="flex justify-between mt-3">
            <span className="text-gray-600 text-sm">{occupied} Occupied</span>
            <span className="text-gray-600 text-sm">{available} Available</span>
           </div>
        </div>
  )
}
