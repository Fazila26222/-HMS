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
          end title={!open ? "Dashboard" : ""}
          className="hover:text-blue-400 hover:bg-gray-100 rounded-lg p-2 
          cursor-pointer gap-4 flex items-center whitespace-nowrap"
        >
          <FontAwesomeIcon icon={faGauge} />
          {open && <span>Dashboard</span>}
        </NavLink>
        {/*Hospital Menagement */}
        <ul className="space-y-6">
          <li>
            <div title={!open ? "Hospital Management" : ""}
              onClick={() => togleMenu("hospital")}
              className="flex items-center justify-between whitespace-nowrap hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
            >
              <div className="flex items-center gap-4 whitespace-nowrap">
                <FontAwesomeIcon icon={faHospital} />
                {open && <span> Hospital Menagement </span>}
              </div>
              {open && (
                <FontAwesomeIcon icon={faChevronDown} className="text-sm" />
              )}
            </div>
            {openMenu === "hospital" && (
              <ul className="space-y-3">
                <li>
                  <NavLink
                    to="/doctors" title={!open ? "Doctor" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUserDoctor} />
                    {open && <span>Doctors</span>}
                  </NavLink>
                  <NavLink
                    to="/patients" title={!open ? "patient" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUsers} />
                    {open && <span>Patients</span>}
                  </NavLink>
                  <NavLink
                    to="/appointments" title={!open ? "appointment" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faCalendarCheck} />
                    {open && <span>Appointments</span>}
                  </NavLink>
                  <NavLink
                    to="/departments" title={!open ? "department" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faBuilding} />
                    {open && <span>Departments</span>}
                  </NavLink>
                  <NavLink
                    to="/doctorschedule" title={!open ? "doctor schedule" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faCalendarDays} />
                    {open && <span>DoctorSchedule</span>}
                  </NavLink>
                  <NavLink
                    to="/nurses" title={!open ? "nurses" : ""}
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
            <div title={!open ? "Medical Services" : ""}
              onClick={() => togleMenu("medical")}
              className="flex items-center hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
            >
              <div className="flex items-center gap-4 whitespace-nowrap">
                <FontAwesomeIcon icon={faFlask} />
                {open && <span>Medical Services</span>}
              </div>
              {open && (
                <FontAwesomeIcon icon={faChevronDown} className="text-sm" />
              )}
            </div>
            {openMenu === "medical" && (
              <ul className="space-y-3">
                <li>
                  <NavLink
                    to="/medicalrecords" title={!open ? "medical record" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faFileMedical} />
                    {open && <span>MedicalRecords</span>}
                  </NavLink>
                  <NavLink
                    to="/pharmacy" title={!open ? "pharmacy" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faCapsules} />
                    {open && <span>Pharmacy</span>}
                  </NavLink>
                  <NavLink
                    to="/laboratory" title={!open ? "laboratory" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faFlask} />
                    {open && <span>Laboratory</span>}
                  </NavLink>
                  <NavLink
                    to="/blood bank" title={!open ? "blood bank" : ""}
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
            <div title={!open ? "Hospital Resources" : ""}
              onClick={() => togleMenu("hospitalResourcs")}
              className="flex items-center hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
            >
              <div className="flex items-center gap-4 whitespace-nowrap">
                <FontAwesomeIcon icon={faHospital} />
                {open && <span>Hospital Resources</span>}
              </div>
              {open && (
                <FontAwesomeIcon icon={faChevronDown} className="text-sm" />
              )}
            </div>
            {openMenu === "hospitalResourcs" && (
              <ul className="space-y-3 ">
                <li>
                  <NavLink
                    to="/bedmanagement" title={!open ? "bed management" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-2 whitespace-nowrap"
                  >
                    <FontAwesomeIcon icon={faBed} />
                    {open && <span>BedManagement</span>}
                  </NavLink>
                  <NavLink
                    to="/wards" title={!open ? "wards" : ""}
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
            <div title={!open ? "Human Resources" : ""}
              onClick={() => togleMenu("humanresources")}
              className="flex items-center hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <FontAwesomeIcon icon={faUsers} />
                {open && <span> Human Resources</span>}
              </div>
              {open && (
                <FontAwesomeIcon icon={faChevronDown} className="text-sm" />
              )}
            </div>
            {openMenu === "humanresources" && (
              <ul className="space-y-3">
                <li>
                  <NavLink
                    to="/users" title={!open ? "user" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUsers} />
                    {open && <span>Users</span>}
                  </NavLink>
                  <NavLink
                    to="/admin" title={!open ? "admin" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUserShield} />
                    {open && <span>Admin</span>}
                  </NavLink>
                  <NavLink
                    to="/doctors" title={!open ? "doctor" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUserDoctor} />
                    {open && <span>Doctors</span>}
                  </NavLink>
                  <NavLink
                    to="/nurses" title={!open ? "nurse" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUserNurse} />
                    {open && <span> Nurses</span>}
                  </NavLink>
                  <NavLink
                    to="/receptionists" title={!open ? "receptionist" : ""}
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
            <div title={!open ? "Communication" : ""}
              onClick={() => togleMenu("Communication")}
              className="flex items-center hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <FontAwesomeIcon icon={faCommentAlt} />
                {open && <span>Communication</span>}
              </div>
              {open && (
                <FontAwesomeIcon icon={faChevronDown} className="text-sm" />
              )}
            </div>
            {openMenu === "Communication" && (
              <ul className="space-y-3">
                <li>
                  <NavLink
                    to="/chat" title={!open ? "chat" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faComment} />
                    {open && <span> Chat</span>}
                  </NavLink>
                  <NavLink
                    to="/email" title={!open ? "email" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faEnvelope} />
                    {open && <span> Email</span>}
                  </NavLink>
                  <NavLink
                    to="/notifications" title={!open ? "notification" : ""}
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
            <div title={!open ? "Finance" : ""}
              onClick={() => togleMenu("Finance")}
              className="flex items-center hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <FontAwesomeIcon icon={faMoneyBill1Wave} />
                {open && <span>Finance</span>}
              </div>
              {open && (
                <FontAwesomeIcon icon={faChevronDown} className="text-sm" />
              )}
            </div>
            {openMenu === "Finance" && (
              <ul className=" space-y-3">
                <li>
                  <NavLink
                    to="/invoice" title={!open ? "invoice" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faFileInvoice} />
                    {open && <span>Invoice</span>}
                  </NavLink>
                  <NavLink
                    to="/billing" title={!open ? "billing" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faReceipt} />
                    {open && <span> Billing</span>}
                  </NavLink>
                  <NavLink
                    to="/payment" title={!open ? "payment" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faCreditCard} />
                    {open && <span>Payment</span>}
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/*Reports */}

          <li>
            <div title={!open ? "Reports" : ""}
              onClick={() => togleMenu("Report")}
              className="flex items-center hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <FontAwesomeIcon icon={faFileLines} />
                {open && <span>Reports</span>}
              </div>
              {open && (
                <FontAwesomeIcon icon={faChevronDown} className="text-sm" />
              )}
            </div>
            {openMenu === "Report" && (
              <ul className="space-y-3">
                <li>
                  <NavLink
                    to="/account" title={!open ? "account" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUserCircle} />
                    {open && <span>Account</span>}
                  </NavLink>
                  <NavLink
                    to="/settings" title={!open ? "setting" : ""}
                    className="hover:text-blue-400 flex gap-4 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faGear} />
                    {open && <span>Settings</span>}
                  </NavLink>
                </li>
              </ul>
            )}
          </li>
        </ul>
      </div>
    </aside>
  );
}
