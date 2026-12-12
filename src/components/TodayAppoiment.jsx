import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCalendar } from "@fortawesome/free-solid-svg-icons";

export default function SecondCard({data}) {
  const {title, time, patient, status} = data;
  return (
    <div className=' bg-white hover:bg-gray-100 cursor-pointer shadow-sm rounded-lg p-5 border border-gray-200'>
      <div className="text-gray-500 text-sm whitespace-nowrap">
       <h3> <FontAwesomeIcon icon={faCalendar} className="text-blue-600 p-1 rounded-lg bg-blue-200"/>
      <span className="ml-1">{title} <span><button className="text-green-600">View</button></span></span>  
       </h3></div>
      
       <h2 className='text-sm font-bold text-gray-900 mt-2 whitespace-nowrap'>
        {time} <span className="ml-4">{patient}</span>
        </h2>
        <button className="w-full bg-green-300 rounded-lg text-green-900 mt-3">{status}</button>
    </div>
  );
}
