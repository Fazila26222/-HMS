import { SAData } from "../JSON/Dashbord.json"
export default function StaffAttendance({data}) {
  return (
    <div className=" bg-white shadow-sm rounded-lg border border-gray-200 hover:bg-gray-100">
       <div className="flex items-center justify-between  p-4">
        <h2 className="text-lg">Staff Attendance</h2>
        <span className="text-sm text-gray-500">13 / 13 today . 100%</span>
       </div>
       <div className="border border-gray-100">
       {SAData.map((item) =>{
        const percentage = (item.present / item.total) * 100;
        return(
            <div key={item.id}
            className="grid grid-cols-5 items-center gap-3 px-4 py-2"
            >
                <div className="text-sm">{item.role}</div>
                <div className="text-center">{item.total}</div>
                <div><span className="bg-blue-100 text-blue-600 rounded-full w-10 h-10 items-center flex justify-center">{item.present}</span></div>
                <div className="bg-gray-200 h-2 rounded-full overflow-hidden">
                    <div className="bg-blue-600 h-full rounded-full"
                    style={{width:`${percentage}%`}}></div>
                </div>
                <div className="text-sm">{percentage}%</div>
            </div>
        )
       })}
       </div>
    </div>
  )
}
