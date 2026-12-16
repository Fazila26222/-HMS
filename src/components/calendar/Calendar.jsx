import { useState } from "react";

import FullCalendar from "@fullcalendar/react";
import dayGridPlugin from "@fullcalendar/react/daygrid";
import timeGridPlugin from "@fullcalendar/react/timegrid";
import interactionPlugin from "@fullcalendar/react/interaction";
import themePlugin from "@fullcalendar/react/themes/monarch";

import "@fullcalendar/react/skeleton.css";
import "@fullcalendar/react/themes/monarch/theme.css";
import "@fullcalendar/react/themes/monarch/palettes/purple.css";

import EventModal from "./EventModal";
import TodoList from "./TodoList";

export default function Calendar({ onClose }) {
  const [events, setEvents] = useState([
    {
      id: "1",
      title: "Doctor Appointment",
      start: "2026-12-15",
      backgroundColor: "#eff6ff",
    },
    {
      id: "2",
      title: "Free Dental Treatment",
      start: "2026-12-07",
      end: "2026-12-10",
      backgroundColor: "#eff6ff",
    },
  ]);

  const [showModal, setShowModal] = useState(false);
  const [selectedDate, setSelectedDate] = useState("");

  // Click on date
  const handleDateClick = (info) => {
    setSelectedDate(info.dateStr);
    setShowModal(true);
  };

  // Save Event
  const handleSaveEvent = (newEvent) => {
    setEvents((prev) => [
      ...prev,
      {
        ...newEvent,
        id: crypto.randomUUID(),
      },
    ]);
    setShowModal(false);
  };
  return (
    <div className="fixed inset-0 z-[9999] bg-black/50 f;ex items-center justify-center p-4">
      <div className="grid grid-cols-1 lg:grid-cols-4 p-4">
        <button
          onClick={onClose}
          className="absolute top-7 right-10 z-50 text-gray-900 hover:text-blue-900 cursor-pointer"
        >
          x
        </button>
        {/* Calendar */}
        <div className="relative lg:col-span-3 bg-white rounded-xl shadow-sm border p-4">
          <FullCalendar
            plugins={[
              dayGridPlugin,
              timeGridPlugin,
              interactionPlugin,
              themePlugin,
            ]}
            initialView="dayGridMonth"
            headerToolbar={{
              left: "prev,next today",
              center: "title",
              right: "dayGridMonth,timeGridWeek,timeGridDay",
            }}
            events={events}
            dateClick={handleDateClick}
            height="650px"
            dayMaxEvents={2}
            selectable={false}
            eventDisplay="block"
            nowIndicator={true}
            buttonText={{
              today: "Today",
              month: "Month",
              week: "Week",
              day: "Day",
            }}
          />
        </div>
        {/* Todo List */}
        <div className="lg:col-span-1">
          <TodoList />
        </div>
        {/* Event Modal */}
        {showModal && (
          <EventModal
            selectedDate={selectedDate}
            onClose={() => setShowModal(false)}
            onSave={handleSaveEvent}
          />
        )}
      </div>
    </div>
  );
}
