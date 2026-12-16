import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar } from "@fortawesome/free-solid-svg-icons";

export default function SecondCard({data}) {
  const {title, time, patient, status} = data;
  return (
    <div className=' bg-white hover:bg-gray-100 cursor-pointer shadow-sm rounded-lg p-5 border border-gray-200'>
      <div className="text-gray-500 text-sm whitespace-nowrap">
       <h3> <FontAwesomeIcon icon={faCalendar} className="text-blue-600 p-1 rounded-lg bg-blue-200"/>
      <span className="ml-2">{title} <span><button className="text-blue-600 ml-3">View</button></span></span>  
       </h3></div>
      
       <h2 className='text-sm font-bold text-gray-900 mt-2 whitespace-nowrap'>
        {time} <span className="ml-4">{patient}</span>
        </h2>
        <button className="w-full bg-blue-300 rounded-lg text-blue-700 mt-4 p-2">{status}</button>
    </div>
  );
}
