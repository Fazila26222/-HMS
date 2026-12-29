import React from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/Layout.jsx";
import Dashbord from "./pages/Dashbord.jsx";
import Doctors from "./pages/Doctors/Doctors.jsx"
import Patients from "./pages/Patients/Patients.jsx"
import Chat from "./Pages/Chat";
import Notifications from "./pages/Notifications.jsx";
import Email from "./Pages/Email";
import { NotificationProvider } from "./context/NotificationContext.jsx";
import Reports from "./pages/Reports.jsx";
export default function App() {
  return (
    
    <BrowserRouter>
    <NotificationProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashbord />} />
          <Route path="/chat" element={<Chat />}
           />
           <Route path="/notifications" element={<Notifications />}
           />
          <Route path="/email" element={<Email />}
           /> 
           <Route path="/doctors" element={<Doctors />}
           />
           <Route path="/reports" element={<Reports />}
           />  
           <Route path="/patients" element={<Patients />}
           /> 
        </Route>
      </Routes>
      </NotificationProvider>
    </BrowserRouter>
   
  );
}