import react, { useState } from "react";
import React from "react";
import { NavLink } from "react-router";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faGauge,
  faUserDoctor,
  faUsers,
  faUserNurse,
  faHospital,
  faChevronDown,
  faFlask,
  faFileMedical,
  faCapsules,
  faBuilding,
  faCalendarDays,
  faCalendarCheck,
  faBed,
  faHeadset,
  faUserShield,
  faBell,
  faEnvelope,
  faComment,
  faCommentAlt,
  faCreditCard,
  faReceipt,
  faFileInvoice,
  faMoneyBill1Wave,
  faGear,
  faUserCircle,
  faFileLines,
  faDroplet,
  faStethoscope,
  faPills,
  faXRay,
  faBoxesStacked,
} from "@fortawesome/free-solid-svg-icons";

export default function Sidebar({ open }) {
  const [openMenu, setOpenMenu] = useState("");
  const togleMenu = (menu) => {
    setOpenMenu(openMenu === menu ? "" : menu);
  };
  return (
    <aside
      className={`${open ? "w-64 p-4" : "w-12 px-2 py-4"} shrink-0 h-full 
    overflow-y-auto overflow-x-hidden bg-white shadow-md rounded-lg 
    flex flex-col border border-gray-200
    `}
    >
      <div className="flex gap-4 flex-col text-gray-500 ">
        <NavLink
          to="/"
          end
          title={!open ? "Dashboard" : ""}
          className="hover:text-blue-400 hover:bg-gray-100 rounded-lg p-2 
          cursor-pointer gap-4 flex items-center whitespace-nowrap"
        >
          <FontAwesomeIcon icon={faGauge} />
          {open && <span>Dashboard</span>}
        </NavLink>
        {/*Hospital Menagement */}
        <ul className="space-y-6">
          <li>
            <div
              title={!open ? "Hospital Management" : ""}
              onClick={() => togleMenu("hospital")}
              className="flex items-center justify-between hover:text-blue-400 hover:bg-gray-100 
              rounded-lg p-1 cursor-pointer"
            >
              <div className="flex items-center gap-4 whitespace-nowrap">
                <FontAwesomeIcon icon={faHospital} />
                {open && <span> Hospital Menagement </span>}
              </div>
              {open && (
                <FontAwesomeIcon icon={faChevronDown}
                  className={`text-sm ${
                    openMenu === "hospital" ? "rotate-180" : ""
                  }`} />
              )}
            </div>
            {openMenu === "hospital" && (
              <ul className="space-y-3 pl-3 pt-3">
                <li>
                  <NavLink
                    to="/doctors"
                    title={!open ? "Doctor" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUserDoctor} />
                    {open && <span>Doctors</span>}
                  </NavLink>
                  <NavLink
                    to="/patients"
                    title={!open ? "patient" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUsers} />
                    {open && <span>Patients</span>}
                  </NavLink>
                  <NavLink
                    to="/appointments"
                    title={!open ? "appointment" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faCalendarCheck} />
                    {open && <span>Appointments</span>}
                  </NavLink>
                  <NavLink
                    to="/departments"
                    title={!open ? "department" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faBuilding} />
                    {open && <span>Departments</span>}
                  </NavLink>
                  <NavLink
                    to="/doctorschedule"
                    title={!open ? "doctor schedule" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faCalendarDays} />
                    {open && <span>DoctorSchedule</span>}
                  </NavLink>
                  <NavLink
                    to="/nurses"
                    title={!open ? "nurses" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUserNurse} />
                    {open && <span>Nurses</span>}
                  </NavLink>
                </li>
              </ul>
            )}
          </li>
          {/* Medical Services */}

          <li>
            <div
              title={!open ? "Medical Services" : ""}
              onClick={() => togleMenu("medical")}
              className="flex items-center justify-between hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
            >
              <div className="flex items-center gap-4 whitespace-nowrap">
                <FontAwesomeIcon icon={faFlask} />
                {open && <span>Medical Services</span>}
              </div>
              {open && (
                <FontAwesomeIcon icon={faChevronDown}
                  className={`text-sm ${
                    openMenu === "medical" ? "rotate-180" : ""
                  }`} />
              )}
            </div>
            {openMenu === "medical" && (
              <ul className="space-y-3 pl-3 pt-3">
                <li>
                  <NavLink
                    to="/medicalrecords"
                    title={!open ? "medical record" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faFileMedical} />
                    {open && <span>MedicalRecords</span>}
                  </NavLink>
                  <NavLink
                    to="/pharmacy"
                    title={!open ? "pharmacy" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faCapsules} />
                    {open && <span>Pharmacy</span>}
                  </NavLink>
                  <NavLink
                    to="/laboratory"
                    title={!open ? "laboratory" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faFlask} />
                    {open && <span>Laboratory</span>}
                  </NavLink>
                  <NavLink
                    to="/blood bank"
                    title={!open ? "blood bank" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faDroplet} />
                    {open && <span>Blood Bank</span>}
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/* Hospital Resources */}

          <li>
            <div
              title={!open ? "Hospital Resources" : ""}
              onClick={() => togleMenu("hospitalResourcs")}
              className="flex items-center justify-between hover:text-blue-400 hover:bg-gray-100 
              rounded-lg p-1 cursor-pointer"
            >
              <div className="flex items-center gap-4 whitespace-nowrap">
                <FontAwesomeIcon icon={faHospital} />
                {open && <span>Hospital Resources</span>}
              </div>
              {open && (
                <FontAwesomeIcon icon={faChevronDown}
                  className={`text-sm ${
                    openMenu === "hospitalResourcs" ? "rotate-180" : ""
                  }`} />
              )}
            </div>
            {openMenu === "hospitalResourcs" && (
              <ul className="space-y-3 pl-3 pt-3">
                <li>
                  <NavLink
                    to="/bedmanagement"
                    title={!open ? "bed management" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-2 whitespace-nowrap"
                  >
                    <FontAwesomeIcon icon={faBed} />
                    {open && <span>BedManagement</span>}
                  </NavLink>
                  <NavLink
                    to="/wards"
                    title={!open ? "wards" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-2 whitespace-nowrap"
                  >
                    <FontAwesomeIcon icon={faHospital} />
                    {open && <span>Wards</span>}
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/* Human Resources */}

          <li>
            <div
              title={!open ? "Human Resources" : ""}
              onClick={() => togleMenu("humanresources")}
              className="flex items-center justify-between hover:text-blue-400 hover:bg-gray-100 
              rounded-lg p-1 cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <FontAwesomeIcon icon={faUsers} />
                {open && <span> Human Resources</span>}
              </div>
              {open && (
                <FontAwesomeIcon icon={faChevronDown}
                  className={`text-sm ${
                    openMenu === "humanresources" ? "rotate-180" : ""
                  }`} />
              )}
            </div>
            {openMenu === "humanresources" && (
              <ul className="space-y-3 pl-3 pt-3">
                <li>
                  <NavLink
                    to="/users"
                    title={!open ? "user" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUsers} />
                    {open && <span>Users</span>}
                  </NavLink>
                  <NavLink
                    to="/admin"
                    title={!open ? "admin" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUserShield} />
                    {open && <span>Admin</span>}
                  </NavLink>
                  <NavLink
                    to="/doctors"
                    title={!open ? "doctor" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUserDoctor} />
                    {open && <span>Doctors</span>}
                  </NavLink>
                  <NavLink
                    to="/nurses"
                    title={!open ? "nurse" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUserNurse} />
                    {open && <span> Nurses</span>}
                  </NavLink>
                  <NavLink
                    to="/receptionists"
                    title={!open ? "receptionist" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faHeadset} />
                    {open && <span>Receptionists</span>}
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/*Communication */}

          <li>
            <div
              title={!open ? "Communication" : ""}
              onClick={() => togleMenu("Communication")}
              className="flex items-center justify-between hover:text-blue-400 hover:bg-gray-100 
              rounded-lg p-1 cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <FontAwesomeIcon icon={faCommentAlt} />
                {open && <span>Communication</span>}
              </div>
              {open && (
                <FontAwesomeIcon icon={faChevronDown}
                  className={`text-sm ${
                    openMenu === "Communication" ? "rotate-180" : ""
                  }`} />
              )}
            </div>
            {openMenu === "Communication" && (
              <ul className="space-y-3 pl-3 pt-3">
                <li>
                  <NavLink
                    to="/chat"
                    title={!open ? "chat" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faComment} />
                    {open && <span> Chat</span>}
                  </NavLink>
                  <NavLink
                    to="/email"
                    title={!open ? "email" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faEnvelope} />
                    {open && <span> Email</span>}
                  </NavLink>
                  <NavLink
                    to="/notifications"
                    title={!open ? "notification" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faBell} />
                    {open && <span> Notifications</span>}
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/*Finance */}

          <li>
            <div
              title={!open ? "Finance" : ""}
              onClick={() => togleMenu("Finance")}
              className="flex items-center justify-between hover:text-blue-400 hover:bg-gray-100 
              rounded-lg p-1 cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <FontAwesomeIcon icon={faMoneyBill1Wave} />
                {open && <span>Finance</span>}
              </div>
              {open && (
                <FontAwesomeIcon icon={faChevronDown}
                  className={`text-sm ${
                    openMenu === "Finance" ? "rotate-180" : ""
                  }`} />
              )}
            </div>
            {openMenu === "Finance" && (
              <ul className=" space-y-3 pl-3 pt-3">
                <li>
                  <NavLink
                    to="/invoice"
                    title={!open ? "invoice" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faFileInvoice} />
                    {open && <span>Invoice</span>}
                  </NavLink>
                  <NavLink
                    to="/billing"
                    title={!open ? "billing" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faReceipt} />
                    {open && <span> Billing</span>}
                  </NavLink>
                  <NavLink
                    to="/payment"
                    title={!open ? "payment" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faCreditCard} />
                    {open && <span>Payment</span>}
                  </NavLink>
                </li>
              </ul>
            )}
          </li>
          {/* Reports */}
          <li>
            <div
              title={!open ? "Reports" : ""}
              onClick={() => togleMenu("Report")}
              className="flex items-center justify-between hover:text-blue-400 hover:bg-gray-100 rounded-lg p-2 cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <FontAwesomeIcon icon={faFileLines} />
                {open && <span>Reports</span>}
              </div>

              {open && (
                <FontAwesomeIcon
                  icon={faChevronDown}
                  className={`text-sm ${
                    openMenu === "Report" ? "rotate-180" : ""
                  }`}
                />
              )}
            </div>

            {openMenu === "Report" && open && (
              <ul className="space-y-2 pl-6 pt-3">
                <li>
                  <NavLink
                    to="/reports"
                    className="flex items-center gap-3 p-2 text-gray-500 hover:text-blue-400 hover:bg-gray-100 rounded-lg"
                  >
                    <FontAwesomeIcon icon={faFileLines} className="w-4" />
                    Reports
                  </NavLink>
                  <NavLink
                    to="/reports/finance"
                    className="flex items-center gap-3 p-2 text-gray-500 hover:text-blue-400 hover:bg-gray-100 rounded-lg"
                  >
                    <FontAwesomeIcon icon={faMoneyBill1Wave} className="w-4" />
                    Finance
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/reports/appointment"
                    className="flex items-center gap-3 p-2 text-gray-500 hover:text-blue-400 hover:bg-gray-100 rounded-lg"
                  >
                    <FontAwesomeIcon icon={faCalendarCheck} className="w-4" />
                    Appointment
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/reports/patient"
                    className="flex items-center gap-3 p-2 text-gray-500 hover:text-blue-400 hover:bg-gray-100 rounded-lg"
                  >
                    <FontAwesomeIcon icon={faUsers} className="w-4" />
                    Patient
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/reports/opd"
                    className="flex items-center gap-3 p-2 text-gray-500 hover:text-blue-400 hover:bg-gray-100 rounded-lg"
                  >
                    <FontAwesomeIcon icon={faStethoscope} className="w-4" />
                    OPD
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/reports/ipd"
                    className="flex items-center gap-3 p-2 text-gray-500 hover:text-blue-400 hover:bg-gray-100 rounded-lg"
                  >
                    <FontAwesomeIcon icon={faBed} className="w-4" />
                    IPD
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/reports/pharmacy"
                    className="flex items-center gap-3 p-2 text-gray-500 hover:text-blue-400 hover:bg-gray-100 rounded-lg"
                  >
                    <FontAwesomeIcon icon={faPills} className="w-4" />
                    Pharmacy
                  </NavLink>
                </li>
                <li>
                  <NavLink
                    to="/reports/blood-bank"
                    className="flex items-center gap-3 p-2 text-gray-500 hover:text-blue-400 hover:bg-gray-100 rounded-lg"
                  >
                    <FontAwesomeIcon icon={faDroplet} className="w-4" />
                    Blood Bank
                  </NavLink>
                </li>

                <li>
                  <NavLink
                    to="/reports/inventory"
                    className="flex items-center gap-3 p-2 text-gray-500 hover:text-blue-400 hover:bg-gray-100 rounded-lg"
                  >
                    <FontAwesomeIcon icon={faBoxesStacked} className="w-4" />
                    Inventory
                  </NavLink>
                </li>
              </ul>
            )}
          </li>
          {/* Account */}
          <li>
            <NavLink
              to="/account"
              title={!open ? "Account" : ""}
              className="flex items-center gap-4 hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1"
            >
              <FontAwesomeIcon icon={faUserCircle} />
              {open && <span>Account</span>}
            </NavLink>
          </li>

          {/* Settings */}
          <li>
            <NavLink
              to="/settings"
              title={!open ? "Settings" : ""}
              className="flex items-center gap-4 hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1"
            >
              <FontAwesomeIcon icon={faGear} />
              {open && <span>Settings</span>}
            </NavLink>
          </li>
        </ul>
      </div>
    </aside>
  );
}
