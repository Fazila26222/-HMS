import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBell,
  faUser,
  faComment,
  faBars,
  faCalendar,
} from "@fortawesome/free-solid-svg-icons";
import logo from "../assets/Hospital logo.png";
function Navbar({ setOpen, setShowCalender }) {
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  <Navbar setShowCalender={setShowCalender} />;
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

        <button className="text-white transition-transform hover:scale-110 cursor-pointer">
          <FontAwesomeIcon icon={faBell} className="text-x1" />
        </button>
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
