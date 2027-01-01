import * as XLSX from "xlsx";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";

export const getAge = (dob) => {
  if (!dob) return "";
  const birth = new Date(dob);
  const today = new Date();
  let age = today.getFullYear() - birth.getFullYear();
  const m = today.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && today.getDate() < birth.getDate())) age--;
  return age;
};

// "27 Year, 7 Month, 6 Day" (same style as the reference screenshot)
export const getAgeDetail = (dob) => {
  if (!dob) return "—";
  const birth = new Date(`${dob}T00:00:00`);
  const today = new Date();
  let years = today.getFullYear() - birth.getFullYear();
  let months = today.getMonth() - birth.getMonth();
  let days = today.getDate() - birth.getDate();
  if (days < 0) {
    months--;
    days += new Date(today.getFullYear(), today.getMonth(), 0).getDate();
  }
  if (months < 0) {
    years--;
    months += 12;
  }
  return `${years} Year, ${months} Month, ${days} Day`;
};

// Patients imported from the laboratory data have a stored age instead of a date of birth.
// Use the date of birth when there is one, otherwise the stored age.
export const ageInYears = (p) => (p.dateOfBirth ? getAge(p.dateOfBirth) : p.age ?? "");

export const getAgeLabel = (p) => {
  if (p.dateOfBirth) return getAgeDetail(p.dateOfBirth);
  return p.age !== undefined && p.age !== null && p.age !== "" ? `${p.age} Year` : "—";
};

export const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

const HEADERS = [
  "Patient ID",
  "Full Name",
  "Gender",
  "Age",
  "Date of Birth",
  "Blood Group",
  "Phone",
  "Address",
  "Registration Date",
  "Status",
];

const toRows = (patients) =>
  patients.map((p) => [
    p.id,
    p.fullName,
    p.gender,
    ageInYears(p),
    formatDate(p.dateOfBirth),
    p.bloodGroup || "—",
    p.phone,
    p.address || "—",
    formatDate(p.registrationDate),
    p.status,
  ]);

const fileStamp = () => new Date().toISOString().slice(0, 10);
const todayText = () => formatDate(new Date().toISOString());

/* ---------- Excel ---------- */
export const exportToExcel = (patients) => {
  const sheet = XLSX.utils.aoa_to_sheet([HEADERS, ...toRows(patients)]);
  sheet["!cols"] = [
    { wch: 11 }, { wch: 26 }, { wch: 9 }, { wch: 6 }, { wch: 14 },
    { wch: 12 }, { wch: 18 }, { wch: 34 }, { wch: 18 }, { wch: 10 },
  ];
  const book = XLSX.utils.book_new();
  XLSX.utils.book_append_sheet(book, sheet, "Patients");
  XLSX.writeFile(book, `NEWLIFE-Patients-${fileStamp()}.xlsx`);
};

/* ---------- PDF ---------- */
export const exportToPdf = (patients) => {
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });
  const pageWidth = doc.internal.pageSize.getWidth();

  doc.setFontSize(18);
  doc.setTextColor(59, 130, 246);
  doc.text("NEWLIFE Hospital - Patients List", 14, 16);
  doc.setFontSize(10);
  doc.setTextColor(100);
  doc.text(`Generated: ${todayText()}   |   Total: ${patients.length} patients`, 14, 23);

  autoTable(doc, {
    startY: 28,
    head: [HEADERS],
    body: toRows(patients),
    styles: { fontSize: 8, cellPadding: 2 },
    headStyles: { fillColor: [59, 130, 246], textColor: 255 },
    alternateRowStyles: { fillColor: [243, 244, 246] },
    didDrawPage: () => {
      const page = doc.internal.getNumberOfPages();
      doc.setFontSize(8);
      doc.setTextColor(120);
      doc.text(`Page ${page}`, pageWidth - 20, doc.internal.pageSize.getHeight() - 8);
    },
  });

  doc.save(`NEWLIFE-Patients-${fileStamp()}.pdf`);
};

/* ---------- Print ---------- */
const esc = (v) =>
  String(v ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;");

export const printPatients = (patients) => {
  const w = window.open("", "_blank");
  if (!w) {
    alert("Please allow pop-ups for this site to print the list.");
    return;
  }

  const head = HEADERS.map((h) => `<th>${esc(h)}</th>`).join("");
  const body = toRows(patients)
    .map((row) => `<tr>${row.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`)
    .join("");

  w.document.write(`<!doctype html>
<html>
<head>
  <meta charset="utf-8" />
  <title>NEWLIFE - Patients List</title>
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
    thead { display: table-header-group; }
    tr { page-break-inside: avoid; }
  </style>
</head>
<body>
  <h1>NEWLIFE Hospital - Patients List</h1>
  <p>Generated: ${esc(todayText())} &nbsp;|&nbsp; Total: ${patients.length} patients</p>
  <table><thead><tr>${head}</tr></thead><tbody>${body}</tbody></table>
</body>
</html>`);
  w.document.close();
  w.focus();
  setTimeout(() => w.print(), 300);
};