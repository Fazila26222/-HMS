import React from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/Layout.jsx";
import Dashbord from "./pages/Dashbord.jsx";
import Doctors from "./pages/Doctors/Doctors.jsx"
import Chat from "./Pages/Chat";
import Email from "./Pages/Email";
import Patients from "./pages/Patients/Patients";
import Appointments from "./pages/Appointments/Appointments.jsx";

export default function App() {
  return (
    
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashbord />} />
          <Route path="/chat" element={<Chat />}
           />
          <Route path="/email" element={<Email />}
           /> 
           <Route path="/doctors" element={<Doctors />}
           /> 
           <Route path="/patients" element={<Patients />} />
           <Route path="/appointments" element={<Appointments />} />
        </Route>
      </Routes>
    </BrowserRouter>
   
  );
}