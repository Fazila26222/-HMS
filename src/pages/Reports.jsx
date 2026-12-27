import React, { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faBed,
  faCalendarCheck,
  faFilter,
  faUser,
  faMoneyBillTransfer,
  faMoneyBillTrendUp,
  faSackDollar,
} from "@fortawesome/free-solid-svg-icons";
import reporData from "../JSON/Reports.json";
export default function Reports() {
  const icons = {
    faUser,
    faMoneyBillTransfer,
    faMoneyBillTrendUp,
    faSackDollar,
    faCalendarCheck,
    faBed,
  };
  const Filters = {
    reportType: "Patients",
    dataRanges: "Today",
    departement: "All Departement",
    doctors: "All Doctors",
    statuses: "All",
  };
  const [filter, setFilter] = useState(Filters);
  const handleGenerate = () => {
    if (filter.dataRanges === "Custom") {
      if (!startDate || !endDate) {
        alert("Please select both start date and end date");
        return;
      }

      if (endDate < startDate) {
        alert("End Date cannot be earlier than Start Date");
        return;
      }
    }

    console.log({
      ...filter,
      startDate,
      endDate,
    });
  };
  const [startDate, setStartDate] = useState("");
  const [endDate, setEndDate] = useState("");
  const record = reporData.record;
  const fliterPatient = record.patients.filter((item) => {
    return (
      (filter.departement === "All Departement" ||
        item.departement === filter.departement) &&
      (filter.doctors === "All Doctors" || item.doctor === filter.doctors) &&
      (filter.statuses === "All" || item.statuses === filter.statuses)
    );
  });

  const fliterAppointment = record.appointments.filter((item) => {
    return (
      (filter.departement === "All Departement" ||
        item.departement === filter.departement) &&
      (filter.doctors === "All Doctors" || item.doctor === filter.doctors) &&
      (filter.statuses === "All" || item.statuses === filter.statuses)
    );
  });

  const fliterFinance = record.finance.filter((item) => {
    return (
      (filter.departement === "All Departement" ||
        item.departement === filter.departement) &&
      (filter.doctors === "All Doctors" || item.doctor === filter.doctors) &&
      (filter.statuses === "All" || item.statuses === filter.statuses)
    );
  });

  const totalReven = fliterFinance
    .filter((item) => item.type === "Revenue")
    .reduce((sum, item) => sum + item.amount, 0);

  const totalExpens = fliterFinance
    .filter((item) => item.type === "Expense")
    .reduce((sum, item) => sum + item.amount, 0);

  const netprof = totalReven - totalExpens;

  const filterBeds = record.beds.filter((item) => {
    return (
      filter.departement === "All Departement" ||
      item.departement === filter.departement
    );
  });

  const occupiedBeds = filterBeds.filter(
    (item) => item.status === "Occupied",
  ).length;

  const bedOccupancy = filterBeds.length
    ? Math.round((occupiedBeds / filterBeds.length) * 100)
    : 0;
  return (
    <div className="p-6 bg-gray-50 min-h-screen">
      {/* Page Header */}
      <div
        className="flex items-center mb-6 justify-between"
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Reports</h1>
          <p className="text-sm text-gray-500">Hospital Management Reports</p>
        </div>
        <div className="flex gap-2">
          <button className="bg-blue-600 text-white rounded-lg p-2 hover:bg-blue-900 cursor-pointer">
            Print
          </button>
          <button className="bg-green-600 text-white rounded-lg p-2 hover:bg-green-900 cursor-pointer">
            Export PDF
          </button>
          <button className="bg-gray-600 text-white rounded-lg p-2 hover:bg-gray-900 cursor-pointer">
            Export Excel
          </button>
        </div>
      </div>
      {/**Report Filter */}
      <div className="bg-white rounded-lg shadow-sm mb-6 p-5">
        <div className="flex gap-2 items-center mb-5">
          <FontAwesomeIcon icon={faFilter} className="text-blue-600" />
          <h3 className="text-lg font-bold">Report Filters</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/** report type */}
          <div>
            <label>Report Type</label>
            <select
              className="w-full rounded-lg p-2 mt-2 border"
              value={filter.reportType}
              onChange={(e) =>
                setFilter({
                  ...filter,
                  reportType: e.target.value,
                })
              }
            >
              {reporData.filter.reportType.map((item, index) => (
                <option key={index}>{item}</option>
              ))}
            </select>
          </div>

          {/** report range */}
          <div>
            <label>Data Range</label>
            <select
              className="w-full rounded-lg p-2 mt-2 border"
              value={filter.dataRanges}
              onChange={(e) =>
                setFilter({
                  ...filter,
                  dataRanges: e.target.value,
                })
              }
            >
              {reporData.filter.dataRanges.map((item, index) => (
                <option key={index}>{item}</option>
              ))}
            </select>
            {filter.dataRanges === "Custom" && (
              <>
                <div>
                  <label>Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full border rounded-lg p-2"
                  />
                </div>

                <div>
                  <label>End Date</label>
                  <input
                    type="date"
                    min={startDate}
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full border rounded-lg p-2"
                  />
                </div>
              </>
            )}
          </div>

          {/** departement */}
          <div>
            <label>Departement</label>
            <select
              className="w-full rounded-lg p-2 mt-2 border"
              value={filter.departement}
              onChange={(e) =>
                setFilter({
                  ...filter,
                  departement: e.target.value,
                })
              }
            >
              {reporData.filter.departement.map((item, index) => (
                <option key={index}>{item}</option>
              ))}
            </select>
          </div>

          {/** doctor */}
          <div>
            <label>Doctor</label>
            <select
              className="w-full rounded-lg p-2 mt-2 border"
              value={filter.doctors}
              onChange={(e) =>
                setFilter({
                  ...filter,
                  doctors: e.target.value,
                })
              }
            >
              {reporData.filter.doctors.map((item, index) => (
                <option key={index}>{item}</option>
              ))}
            </select>
          </div>

          {/** status */}
          <div>
            <label>Status</label>
            <select
              className="w-full rounded-lg p-2 mt-2 border"
              value={filter.statuses}
              onChange={(e) =>
                setFilter({
                  ...filter,
                  statuses: e.target.value,
                })
              }
            >
              {reporData.filter.statuses.map((item, index) => (
                <option key={index}>{item}</option>
              ))}
            </select>
          </div>

          {/** Button */}
          <div className="flex gap-3 mt-5 justify-end">
            <button
              onClick={() => {
                setFilter(Filters);
                setStartDate("");
                setEndDate("");
              }}
              className="bg-gray-400 px-4 rounded-lg py-2 text-white hover:bg-gray-600 cursor-pointer"
            >
              Reset
            </button>
            <button
              onClick={handleGenerate}
              className="bg-blue-600 px-4 rounded-lg py-2 text-white hover:bg-blue-900 cursor-pointer"
            >
              Generate
            </button>
          </div>
        </div>
      </div>

      {/* Report Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3 sm:gap-5">
        {reporData.cards.map((card) => (
          <div
            key={card.id}
            className=" relative bg-white p-4 sm:p-5 rounded-lg shadow-sm hover:bg-gray-100 cursor-pointer"
          >
            <h3 className="text-gray-500 text-xs">{card.title}</h3>
            <h2 className="text-x1 font-bold mt-2">
              {card.title === "Total Patients"
                ? fliterPatient.length.toLocaleString()
                : card.title === "Total Appointment"
                  ? fliterAppointment.length.toLocaleString()
                  : card.title === "Total Revenue"
                    ? Number(totalReven).toLocaleString('en-US')
                    : card.title === "Total Expenses"
                      ? Number(totalExpens).toLocaleString('en-US')
                      : card.title === "Net Profit"
                        ? Number(netprof).toLocaleString('en-US')
                        : card.title === "Bed Occupancy"
                          ? `${bedOccupancy}%`
                          : card.number}
            </h2>
            <div className="bg-blue-100 text-blue-600 p-3 rounded-full flex right-5 top-10 absolute items-center justify-between">
              <FontAwesomeIcon icon={icons[card.icon]} className="text-lg" />
            </div>
            <p className="text-xs text-blue-600 mt-4">
              {card.change}
              {card.description}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
