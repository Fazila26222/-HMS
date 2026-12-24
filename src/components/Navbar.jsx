import React, { useState, useContext } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBell,
  faUser,
  faComment,
  faBars,
  faCalendar,
} from "@fortawesome/free-solid-svg-icons";
import logo from "../assets/Hospital logo.png";
import { NotificationContext } from "../context/NotificationContext";
function Navbar({ setOpen, setShowCalender }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  <Navbar setShowCalender={setShowCalender} />;
  const [showNote, setShowNote] = useState(false);
  const { notifications } = useContext(NotificationContext);
  return (
    <nav className="w-full bg-blue-500 h-12 md:h-12 shadow-md text-center items-center flex rounded-x1 justify-between px-4 lg:px-8">
      <div className="flex gap-2 items-center">
        <img
          src={logo}
          alt="Hospital logo"
          className="w-12 h-12 md:w-14 md:h-14 object-contain "
        />
        <h2 className="text-sm md:text-md font-semibold text-white">NEWLIFE</h2>
      </div>
      <div className="text-white mx-12">
        <button onClick={() => setOpen((prev) => !prev)}>
          <FontAwesomeIcon icon={faBars} />
        </button>
      </div>
      <div className="md:flex items-center gap-4 hidden lg:gap-6 ml-auto">
        <button className="text-white transition-transform hover:scale-110 cursor-pointer">
          <FontAwesomeIcon icon={faComment} className=" text-x1" />
        </button>
        {/* Calender */}
        <button
          onClick={() => setShowCalender(true)}
          className="text-white transition-transform hover:scale-110 cursor-pointer"
        >
          <FontAwesomeIcon icon={faCalendar} className=" text-x1" />
        </button>
{/* Notifications */}
        <div className="relative">
          <button
            onClick={() => setShowNote((prev) => !prev)}
            className="text-white"
          >
            <FontAwesomeIcon icon={faBell} />
            {notifications.filter((item) => !item.read).length > 0 && (
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
                {notifications.filter((item) => !item.read).length}
              </span>
            )}
          </button>
          {showNote && (
            <div className="absolute right-0 top-10 w-80 bg-white shadow-lg rounded-lg p-4 z-50">
              <h3 className="font-bold text-gray-800 mb-3">Notifications</h3>
              {notifications.slice(0, 4).map((item) => (
                <div key={item.id} className="p-3 text-gray-700">
                  <h4 className="font-bold">{item.title}</h4>
                  <p className="text-sm">{item.message}</p>
                </div>
              ))}

              {notifications.length === 0 && (
                <p className="text-gray-500">No notifications</p>
              )}
            </div>
          )}
        </div>
        {/* Profile */}
        <div className="relative">
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="text-white transition-transform hover:scale-110 cursor-pointer"
          >
            <FontAwesomeIcon icon={faUser} className="text-x1" />
          </button>
          {isProfileOpen && (
            <div className="absolute right-0 top-full mt-2 w-20 z-50 bg-white shadow-lg rounded-lg p-2">
              <p className="text-sm whitespace-nowrap hover:text-blue-500 mt-3 cursor-pointer">
                My Profile
              </p>
              <p className="text-sm whitespace-nowrap hover:text-blue-500 mt-3 cursor-pointer">
                Logout
              </p>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
export default Navbar;
