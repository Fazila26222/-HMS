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
  faPrint,
  faFilePdf,
  faFileExcel,
  faFileCircleCheck,
  faRotateLeft,
} from "@fortawesome/free-solid-svg-icons";
import reporData from "../JSON/Reports.json";
import LineReport from "../components/reports/LineReport";
import PieReport from "../components/reports/PieReport";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import * as XLSX from "xlsx";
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
  {
    /**  const handleGenerate = () => {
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
  */
  }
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

  const [result, setResult] = useState(false);

  const rows = fliterPatient || [];
  const HEADERS = ["ID", "Name", "Doctor", "Departement", "Date", "Statuses"];
  const val = (v) => {
    if (v === null || v === undefined) return "";
    if (typeof v === "object") {
      return (
        v.name ??
        v.fullName ??
        v.title ??
        v.label ??
        v.value ??
        JSON.stringify(v)
      );
    }
    return String(v);
  };

  const toBody = (data) =>
    data.map((r) => [
      val(r.id ?? r.patientId ?? r._id ?? r.patient?.id),
      val(r.name ?? r.patientName ?? r.patient?.name ?? r.fullName),
      val(r.doctor ?? r.doctorName ?? r.doctor?.name ?? r.doctors),
      val(r.departement ?? r.department ?? r.department?.name),
      val(r.date ?? r.appointmentDate ?? r.createdAt ?? r.recordDate),
      val(r.statuses ?? r.status ?? r.status?.name),
    ]);

  /* ================= EXPORT PDF ================= */
  const ExPdf = () => {
    const doc = new jsPDF({
      orientation: "landscape",
      unit: "mm",
      format: "a4",
    });

    const pageWidth = doc.internal.pageSize.getWidth();

    doc.setFontSize(18);
    doc.setTextColor(59, 130, 246);
    doc.text("Patients Report", 14, 16);

    doc.setFontSize(10);
    doc.setTextColor(100);
    doc.text(
      `Generated: ${new Date().toLocaleDateString()}   |   Total: ${rows.length} patients`,
      14,
      23,
    );

    autoTable(doc, {
      startY: 28,
      head: [HEADERS],
      body: toBody(rows),
      styles: { fontSize: 8, cellPadding: 2 },
      headStyles: { fillColor: [59, 130, 246], textColor: 255 },
      alternateRowStyles: { fillColor: [243, 244, 246] },
      didDrawPage: () => {
        const page = doc.internal.getNumberOfPages();
        doc.setFontSize(8);
        doc.setTextColor(120);
        doc.text(
          `Page ${page}`,
          pageWidth - 20,
          doc.internal.pageSize.getHeight() - 8,
        );
      },
    });

    doc.save(`Patients-Report-${Date.now()}.pdf`);
  };

  /* ================= PRINT ================= */
  const print = () => {
    const w = window.open("", "_blank");
    if (!w) {
      alert("Please allow pop-ups for this site to print the report.");
      return;
    }

    const esc = (v) =>
      String(v ?? "")
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");

    const list = Array.isArray(rows) ? rows : [];

    const body = list
      .map(
        (item) => `
      <tr>
      <td>${esc(item.id)}</td>
      <td>${esc(item.name)}</td>
      <td>${esc(item.doctor)}</td>
      <td>${esc(item.departement)}</td>
      <td>${esc(item.date)}</td>
      <td>${esc(item.statuses)}</td>
      </tr>
      `,
      )
      .join("");
    w.document.write(
      `<!doctype html>
    <html>
      <head>
        <meta charset="utf-8" />
        <title>Patients Report</title>
        <style>
          @page { size: A4 landscape; margin: 12mm; }
          * { -webkit-print-color-adjust: exact; print-color-adjust: exact; }
          body { font-family: Arial, sans-serif; color: #1f2937; }
          h1 { color: #3b82f6; margin: 0 0 4px; font-size: 22px; }
          p { margin: 0 0 14px; color: #6b7280; font-size: 12px; }
          table { width: 100%; border-collapse: collapse; font-size: 11px; }
          th { background: #3b82f6; color: #fff; text-align: left; padding: 6px 8px; }
          td { padding: 6px 8px; border-bottom: 1px solid #e5e7eb; }
          tr:nth-child(even) td { background: #f3f4f6; }
        </style>
      </head>
      <body>
        <h1>Patients Report</h1>
        <p>Generated: ${esc(new Date().toLocaleDateString())} | Total: ${list.length} patients</p>
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Doctor</th>
              <th>Department</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>${body}</tbody>
        </table>
      </body>
    </html>
  `,
    );

    w.document.close();
    w.focus();
    setTimeout(() => w.print(), 300);
  };
  const excel = () => {
    const workbook = XLSX.utils.book_new();
    const worksheet = XLSX.utils.json_to_sheet(fliterPatient);
    XLSX.utils.book_append_sheet(workbook, worksheet, "Patients");
    XLSX.writeFile(workbook, "report.xlsx");
  };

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
          <button
            onClick={print}
            className="bg-white text-blue-600 rounded-lg p-2 gap-2 border border-blue-600 cursor-pointer"
          >
            <FontAwesomeIcon icon={faPrint} />
            Print
          </button>
          <button
            onClick={ExPdf}
            className="bg-white text-blue-600 rounded-lg p-2 border border-blue-600 cursor-pointer"
          >
            <FontAwesomeIcon icon={faFilePdf} />
            Export PDF
          </button>
          <button
            onClick={excel}
            className="bg-white text-blue-600 rounded-lg p-2 border border-blue-600 cursor-pointer"
          >
            <FontAwesomeIcon icon={faFileExcel} />
            Export Excel
          </button>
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
                    ? Number(totalReven).toLocaleString("en-US")
                    : card.title === "Total Expenses"
                      ? Number(totalExpens).toLocaleString("en-US")
                      : card.title === "Net Profit"
                        ? Number(netprof).toLocaleString("en-US")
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
      {/**Report Filter */}

      <div className="bg-white rounded-lg shadow-sm mt-4 p-5">
        <div className="flex gap-2 items-center mb-5">
          <FontAwesomeIcon icon={faFilter} className="text-blue-600" />
          <h3 className="text-lg font-bold">Report Filters</h3>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {/** report type */}
          <div>
            <label>Report Type</label>
            <select
              className="w-full rounded-lg p-2 mt-2 border border-gray-200 focus:outline-none focus:border-blue-400"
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
              className="w-full rounded-lg p-2 mt-2 border border-gray-200 focus:outline-none focus:border-blue-400"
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
                    className="w-full border border-gray-200 rounded-lg p-2 focus:outline-none focus:border-blue-400"
                  />
                </div>

                <div>
                  <label>End Date</label>
                  <input
                    type="date"
                    min={startDate}
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full border border-gray-200 rounded-lg p-2 focus:outline-none focus:border-blue-400"
                  />
                </div>
              </>
            )}
          </div>

          {/** departement */}
          <div>
            <label>Departement</label>
            <select
              className="w-full rounded-lg p-2 mt-2 border border-gray-200 focus:outline-none focus:border-blue-400"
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
              className="w-full rounded-lg p-2 mt-2 border border-gray-200 focus:outline-none focus:border-blue-400"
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
              className="w-full rounded-lg p-2 mt-2 border border-gray-200 focus:outline-none focus:border-blue-400"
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
              className="bg-white p-4 rounded-lg py-2 text-blue-600 border border-blue-600 cursor-pointer"
            >
              <FontAwesomeIcon icon={faRotateLeft} />
              Reset
            </button>
            <button
              onClick={() => setResult(true)}
              className="bg-white p-4 rounded-lg py-2 text-blue-600 border border-blue-600 cursor-pointer"
            >
              <FontAwesomeIcon icon={faFileCircleCheck} />
              Generate
            </button>
          </div>
        </div>
      </div>
      {/** Report Result */}

      {result && (
        <div className="bg-white p-4 rounded-xl shadow mt-5">
          <div className="bg-blue-500 p-4 rounded-lg">
            <h2 className="text-xl font-bold text-white">
              {filter.reportType} Report
            </h2>
          </div>
          {filter.reportType === "Patients" && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr>
                    <th className="p-3">ID</th>
                    <th className="p-3">Name</th>
                    <th className="p-3">Doctor</th>
                    <th className="p-3">Department</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {fliterPatient.length > 0 ? (
                    fliterPatient.map((item) => (
                      <tr key={item.id} className="border border-gray-50">
                        <td className="p-3">{item.id}</td>
                        <td className="p-3">{item.name}</td>
                        <td className="p-3">{item.doctor}</td>
                        <td className="p-3">{item.departement}</td>
                        <td className="p-3">{item.date}</td>
                        <td className="p-3">{item.statuses}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center p-4">
                        No data found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}

          {filter.reportType === "Appointments" && (
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead>
                  <tr>
                    <th className="p-3">ID</th>
                    <th className="p-3">Patient</th>
                    <th className="p-3">Doctor</th>
                    <th className="p-3">Department</th>
                    <th className="p-3">Date</th>
                    <th className="p-3">Status</th>
                  </tr>
                </thead>

                <tbody>
                  {fliterAppointment.length > 0 ? (
                    fliterAppointment.map((item) => (
                      <tr key={item.id} className="border border-gray-50">
                        <td className="p-3">{item.id}</td>
                        <td className="p-3">{item.patient}</td>
                        <td className="p-3">{item.doctor}</td>
                        <td className="p-3">{item.departement}</td>
                        <td className="p-3">{item.date}</td>
                        <td className="p-3">{item.statuses}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-center p-4">
                        No data found
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      )}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 mt-5">
        <LineReport />
        <PieReport />
      </div>
    </div>
  );
}
