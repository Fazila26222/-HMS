import Navbar from "./Navbar";
import Sidebar from "./Sidebar";
import { useState, useEffect } from "react";
import Dashbord from "../pages/Dashbord.jsx";
import Calendar from "./calendar/Calendar.jsx";
export default function Layout() {
  //open in phonesize,laptop, and tablet size, close in phone sizes
  const [open, setOpen] = useState(window.innerWidth >= 768);

  useEffect(() => {
    const mq = window.matchMedia("(min-width: 768px)");
    const onChange = (e) => setOpen(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  const [showCalender, setShowCalender] = useState(false);

  return (
    <>
      <div className="h-screen flex flex-col overflow-hidden bg-white dark:bg-gray-950">
        <Navbar setOpen={setOpen} setShowCalender={setShowCalender} />
        <div className="flex flex-1 min-h-0 relative">
          <Sidebar open={open} setOpen={setOpen} />

          <main className="flex-1 min-w-0 overflow-y-auto bg-gray-50 dark:bg-gray-950 text-gray-900 dark:text-gray-100 p-2 sm:p-4 md:p-6">
            <Dashbord />
          </main>
        </div>
      </div>
      {showCalender && <Calendar onClose={() => setShowCalender(false)} />}
    </>
  );
}
