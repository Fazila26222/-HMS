import React from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBell, faUser, faComment, faBars, faCalendar } from "@fortawesome/free-solid-svg-icons";
import logo from "../assets/Hospital logo.png";
function Navbar({setOpen}) {
  
  return (
    <nav className="w-full bg-blue-500 h-16 md:h-20 shadow-md text-center items-center flex rounded-lg justify-between px-4 lg:px-8">
      <div className="flex gap-2 items-center">
        <img src={logo} alt="Hospital logo" className="w-10 h-10 md:w-14 md:h-14 object-contain " />
        <h2 className="text-xl md:text-2xl font-bold text-white">NEWLIFE</h2>
      </div>
      <div className="text-white mx-20">
        <button onClick={() => setOpen(prev => !prev)}>
          <FontAwesomeIcon icon={faBars} />
        </button>
      </div>
      <div className="hidden md:block flex-1 mx-4 lg:mx-10">
        <input
          type="text"
          placeholder="search hear..."
          className="w-full max-w-md px-4 py-2 bg-transparent text-white placeholder-white/70
           border border-white rounded-lg outline-none
          focus:ring-2 focus:ring-white focus:border-transparent"
        />
      </div>
      <div className="md:flex items-center gap-4 hidden lg:gap-6 ml-auto">
        <button className="text-white transition-transform hover:scale-110 cursor-pointer">
          <FontAwesomeIcon icon={faComment} className=" text-x1" />
        </button>
          <button className="text-white transition-transform hover:scale-110 cursor-pointer">
          <FontAwesomeIcon icon={faCalendar} className=" text-x1" />
        </button>
        <button className="text-white transition-transform hover:scale-110 cursor-pointer">
          <FontAwesomeIcon icon={faBell} className="text-x1" />
        </button>
        <button className="text-white transition-transform hover:scale-110 cursor-pointer">
          <FontAwesomeIcon icon={faUser} className="text-x1" />
        </button>
      </div>
    </nav>
  );
}
export default Navbar;
