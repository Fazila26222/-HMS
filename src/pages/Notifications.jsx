import React from 'react'
import {FontAwesomeIcon} from "@fortawesome/react-fontawesome";
import { faBellSlash } from "@fortawesome/free-solid-svg-icons";
import { useContext } from 'react';
import { NotificationContext } from '../context/NotificationContext';
export default function Notifications() {
  const {notifications, setNotifications} = useContext(NotificationContext);
  const mark = () =>{
    setNotifications(
      notifications.map((item) =>({
        ...item,
        read:true
      }))
    );
  };
  const deleteAll = () => {
    setNotifications([]);
  };
 return (
    <div className="w-full p-5 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-lg shadow-sm border border-gray-200">
        {/* Header */}
        <div className="flex justify-between items-center p-5 border-b">
          <div className="flex items-center gap-2">
            <h2 className="text-lg font-bold">
              Notifications
            </h2>
            <span className="bg-blue-100 text-blue-600 px-2 py-1 rounded-lg text-sm">
              {notifications.length}
            </span>
          </div>
          <div className="flex gap-3">
            <button onClick={mark} className="text-sm text-blue-600 hover:text-blue-800 px-3 py-2 rounded-md cursor-pointer">
              Mark all as read
            </button>
            <button onClick={deleteAll} className="bg-red-400 text-white px-3 py-2 rounded-md text-sm hover:bg-red-600 cursor-pointer">
              Delete all
            </button>
          </div>
        </div>
        {/* Empty State */}
        {notifications.length > 0 ? (
          notifications.map((item) =>(
           <div key={item.id} className='p-4 flex justify-between items-center'>
            <div>
              <h3 className='font-bold'>{item.title}</h3>
              <p className='text-gray-600'>{item.message}</p>
              <p className='text-gray-400'>{item.date}-{item.item}</p>
            </div>
            <span className={item.read ? "text-green-600 text-sm":"text-blue-600 text-sm"}>{item.read ? "Read" : "Unread"}</span>
           </div>
          ))
        ):(
        <div className="flex flex-col items-center justify-center py-24">
          <FontAwesomeIcon icon={faBellSlash} className="text-5xl text-gray-400 mb-4" />
          <p className="text-gray-500">
            No Records Found
          </p>
        </div>
        )}
      </div>
    </div>
  );
};
