import React from "react";
import { BrowserRouter, Routes, Route } from "react-router";
import Layout from "./components/Layout.jsx";
import Dashbord from "./pages/Dashbord.jsx";
<<<<<<< HEAD
import Doctors from "./pages/Doctors/Doctors.jsx";
import Chat from "./pages/Chat";
import Email from "./pages/Email";
import MedicalRecords from "./pages/MedicalRecords";
import Pharmacy from "./pages/Pharmacy";
import Laboratory from "./pages/Laboratory";
import BloodBank from "./pages/BloodBank";
import MedicineSales from "./pages/MedicienSales.jsx";
=======
import Doctors from "./pages/Doctors/Doctors.jsx"
import Patients from "./pages/Patients/Patients.jsx"
import Chat from "./Pages/Chat";
import Notifications from "./pages/Notifications.jsx";
import Email from "./Pages/Email";
import Patients from "./pages/Patients/Patients";

export default function App() {
  return (
    <BrowserRouter>
    <NotificationProvider>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Dashbord />} />
<<<<<<< HEAD
          <Route path="/chat" element={<Chat />} />
          <Route path="/email" element={<Email />} />
          <Route path="/doctors" element={<Doctors />} />
          <Route path="/medicalrecords" element={<MedicalRecords />} />
          <Route path="/pharmacy" element={<Pharmacy />} />
          <Route path="/laboratory" element={<Laboratory />} />
          <Route path="/bloodbank" element={<BloodBank />} />
          <Route path="/medicinesales" element={<MedicineSales />} />
=======
          <Route path="/chat" element={<Chat />}
           />
           <Route path="/notifications" element={<Notifications />}
           />
          <Route path="/email" element={<Email />}
           /> 
           <Route path="/doctors" element={<Doctors />}
           /> 
           <Route path="/patients" element={<Patients />} />
        </Route>
      </Routes>
      </NotificationProvider>
    </BrowserRouter>
  );
}