import react, { useState } from "react";
import React from "react";
import { NavLink } from "react-router";
import profile from "../assets/profile.jpg";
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
      className={`${open ? "w-64 p-4" : "w-12 p-3"} shrink-0 h-full 
    overflow-y-auto overflow-x-hidden bg-white shadow-md rounded-lg 
    flex flex-col
    `}
    >
      <h3 className="text-2xl font-bold ml-6 p-3 text-center">Main</h3>
      <div className="flex gap-3 flex-col text-gray-500 ">
        <NavLink
          to="/"
          end
          className="hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1 
          cursor-pointer gap-4 flex items-center whitespace-nowrap"
          >
            <FontAwesomeIcon icon={faGauge} />
            Dashboard
          </NavLink>
          {/*Hospital Menagement */}
          <ul className="space-y-2">
            <li>
              <div
                onClick={() => togleMenu("hospital")}
                className="flex items-center justify-between whitespace-nowrap hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
            >
              <div className="flex items-center gap-4 whitespace-nowrap">
                <FontAwesomeIcon icon={faHospital} />
                Hospital Menagement
              </div>
              <FontAwesomeIcon icon={faChevronDown} className="text-sm"/>
            </div>
            {openMenu === "hospital" && (
              <ul className="mt-2 space-y-1">
                <li>
                  <NavLink
                    to="/doctors"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUserDoctor} />
                    Doctors
                  </NavLink>
                  <NavLink
                    to="/patients"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUsers} />
                    Patients
                  </NavLink>
                  <NavLink
                    to="/appointments"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faCalendarCheck} />
                    Appointments
                  </NavLink>
                  <NavLink
                    to="/departments"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faBuilding} />
                    Departments
                  </NavLink>
                  <NavLink
                    to="/doctorschedule"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faCalendarDays} />
                    DoctorSchedule
                  </NavLink>
                  <NavLink
                    to="/nurses"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUserNurse} />
                    Nurses
                  </NavLink>
                </li>
              </ul>
            )}
          </li>
          {/* Medical Services */}

          <li>
            <div
              onClick={() => togleMenu("medical")}
              className="flex items-center hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
            >
              <div className="flex items-center gap-4 whitespace-nowrap">
                <FontAwesomeIcon icon={faFlask} />
                Medical Services
              </div>
              <FontAwesomeIcon icon={faChevronDown} className="text-sm"/>
            </div>
            {openMenu === "medical" && (
              <ul className="mt-2 space-y-1">
                <li>
                  <NavLink
                    to="/medicalrecords"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faFileMedical} />
                    MedicalRecords
                  </NavLink>
                  <NavLink
                    to="/pharmacy"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faCapsules} />
                    Pharmacy
                  </NavLink>
                  <NavLink
                    to="/laboratory"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faFlask} />
                    Laboratory
                  </NavLink>
                  <NavLink
                    to="/laboratory"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faDroplet} />
                    Blood Bank
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/* Hospital Resources */}

          <li>
            <div
              onClick={() => togleMenu("hospitalResourcs")}
              className="flex items-center hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
            >
              <div className="flex items-center gap-4 whitespace-nowrap">
                <FontAwesomeIcon icon={faHospital} />
                Hospital Resources
              </div>
              <FontAwesomeIcon icon={faChevronDown} className="text-sm"/>
            </div>
            {openMenu === "hospitalResourcs" && (
              <ul className="mt-2 space-y-1 ">
                <li>
                  <NavLink
                    to="/bedmanagement"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-2 whitespace-nowrap"
                  >
                    <FontAwesomeIcon icon={faBed} />
                    BedManagement
                  </NavLink>
                  <NavLink
                    to="/wards"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-2 whitespace-nowrap"
                  >
                    <FontAwesomeIcon icon={faHospital} />
                    Wards
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/* Human Resources */}

          <li>
            <div
              onClick={() => togleMenu("humanresources")}
              className="flex items-center hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <FontAwesomeIcon icon={faUsers} />
                Human Resources
              </div>
              <FontAwesomeIcon icon={faChevronDown} className="text-sm"/>
            </div>
            {openMenu === "humanresources" && (
              <ul className="mt-2 space-y-1">
                <li>
                  <NavLink
                    to="/users"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUsers} />
                    Users
                  </NavLink>
                  <NavLink
                    to="/admin"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUserShield} />
                    Admin
                  </NavLink>
                  <NavLink
                    to="/doctors"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUserDoctor} />
                    Doctors
                  </NavLink>
                  <NavLink
                    to="/nurses"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUserNurse} />
                    Nurses
                  </NavLink>
                  <NavLink
                    to="/receptionists"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faHeadset} />
                    Receptionists
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/*Communication */}

          <li>
            <div
              onClick={() => togleMenu("Communication")}
              className="flex items-center hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <FontAwesomeIcon icon={faCommentAlt} />
                Communication
              </div>
              <FontAwesomeIcon icon={faChevronDown} className="text-sm"/>
            </div>
            {openMenu === "Communication" && (
              <ul className="mt-2 space-y-1">
                <li>
                  <NavLink
                    to="/chat"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faComment} />
                    Chat
                  </NavLink>
                  <NavLink
                    to="/email"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faEnvelope} />
                    Email
                  </NavLink>
                  <NavLink
                    to="/notifications"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faBell} />
                    Notifications
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

            {/*Finance */}

          <li>
            <div
              onClick={() => togleMenu("Finance")}
              className="flex items-center hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <FontAwesomeIcon icon={faMoneyBill1Wave} />
                Finance
              </div>
              <FontAwesomeIcon icon={faChevronDown} className="text-sm"/>
            </div>
            {openMenu === "Finance" && (
              <ul className="mt-2 space-y-1">
                <li>
                  <NavLink
                    to="/invoice"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faFileInvoice} />
                    Invoice
                  </NavLink>
                  <NavLink
                    to="/billing"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faReceipt} />
                    Billing
                  </NavLink>
                  <NavLink
                    to="/payment"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faCreditCard} />
                    Payment
                  </NavLink>
                </li>
              </ul>
            )}
          </li>

          {/*Reports */}

          <li>
            <div
              onClick={() => togleMenu("Report")}
              className="flex items-center hover:text-blue-400 hover:bg-gray-100 rounded-lg p-1
            cursor-pointer"
            >
              <div className="flex items-center gap-4">
                <FontAwesomeIcon icon={faFileLines} />
                Reports
              </div>
              <FontAwesomeIcon icon={faChevronDown} className="text-sm" />
            </div>
            {openMenu === "Report" && (
              <ul className="mt-2 space-y-1">
                <li>
                  <NavLink
                    to="/reports"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faFileLines} />
                    Reports
                  </NavLink>
                  <NavLink
                    to="/account"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faUserCircle} />
                    Account
                  </NavLink>
                  <NavLink
                    to="/settings"
                    className="hover:text-blue-400 flex gap-2 rounded-lg hover:bg-gray-100 p-1"
                  >
                    <FontAwesomeIcon icon={faGear} />
                    Settings
                  </NavLink>
                </li>
              </ul>
            )}
          </li>
        </ul>
      </div>
      <div className="mt-auto border-t p-3">
        {/* User Profile */}
        <div className="flex items-center rounded-lg shadow-gray-600 p-2 justify-between bg-gray-100 w-full min-w-0 gap-1 ml-2">
          <div>
            <img src={profile} alt="profile"
            className="w-10 h-10 rounded-full object-cover shrink-0"
            />
          </div>
          <div className="flex-1 min-w-0">
            <h3 className="font-bold ml-2 whitespace-nowrap text-sm md:text-base">Sharara Naderi</h3>
            <h4 className="text-gray-400 ml-2 text-sm">Admin</h4>
          </div>
          <div>
            <FontAwesomeIcon icon={faChevronDown}
            className="text-gray-400 text-sm cursor-pointer shrink-0"/>
          </div>
        </div>
        </div>
    </aside>
  );
}