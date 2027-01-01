// Sample doctors, written to server/data/doctors.json the first time the server starts.
export const seedDoctors = [
  {
    id: "DOC-001", fullName: "Dr. Sarah Rahman", gender: "Female", dateOfBirth: "1984-03-12", bloodGroup: "A+",
    phone: "+880 1700 000001", email: "sarah.rahman@newlife.com", address: "12 Green Road", city: "Chattogram",
    specialization: "Cardiologist", department: "Cardiology", qualification: "MBBS, MD (Cardiology)", experience: 14,
    licenseNumber: "BMDC-10234", consultationFee: 50, joiningDate: "2015-06-01", employmentType: "Full-time",
    workingDays: ["Sun", "Mon", "Tue", "Wed", "Thu"], startTime: "09:00", endTime: "16:00", status: "Active", photo: "",
  },
  {
    id: "DOC-002", fullName: "Dr. Imran Hossain", gender: "Male", dateOfBirth: "1979-11-05", bloodGroup: "B+",
    phone: "+880 1700 000002", email: "imran.hossain@newlife.com", address: "45 Lake View Avenue", city: "Chattogram",
    specialization: "Neurologist", department: "Neurology", qualification: "MBBS, FCPS (Neurology)", experience: 18,
    licenseNumber: "BMDC-08871", consultationFee: 60, joiningDate: "2012-01-15", employmentType: "Full-time",
    workingDays: ["Sun", "Tue", "Thu"], startTime: "10:00", endTime: "17:00", status: "Active", photo: "",
  },
  {
    id: "DOC-003", fullName: "Dr. Nusrat Jahan", gender: "Female", dateOfBirth: "1988-07-22", bloodGroup: "O+",
    phone: "+880 1700 000003", email: "nusrat.jahan@newlife.com", address: "7 Hill Side Lane", city: "Chattogram",
    specialization: "Pediatrician", department: "Pediatrics", qualification: "MBBS, DCH", experience: 9,
    licenseNumber: "BMDC-15520", consultationFee: 35, joiningDate: "2018-09-10", employmentType: "Full-time",
    workingDays: ["Sat", "Sun", "Mon", "Wed"], startTime: "08:00", endTime: "14:00", status: "Active", photo: "",
  },
  {
    id: "DOC-004", fullName: "Dr. Kamal Uddin", gender: "Male", dateOfBirth: "1975-01-30", bloodGroup: "AB+",
    phone: "+880 1700 000004", email: "kamal.uddin@newlife.com", address: "88 Station Road", city: "Chattogram",
    specialization: "Orthopedic Surgeon", department: "Orthopedics", qualification: "MBBS, MS (Orthopedics)", experience: 22,
    licenseNumber: "BMDC-05312", consultationFee: 70, joiningDate: "2010-03-20", employmentType: "Visiting",
    workingDays: ["Mon", "Thu"], startTime: "15:00", endTime: "19:00", status: "Inactive", photo: "",
  },
  {
    id: "DOC-005", fullName: "Dr. Farzana Akter", gender: "Female", dateOfBirth: "1990-09-14", bloodGroup: "A-",
    phone: "+880 1700 000005", email: "farzana.akter@newlife.com", address: "21 Park Street", city: "Chattogram",
    specialization: "Dermatologist", department: "Dermatology", qualification: "MBBS, MD (Dermatology)", experience: 7,
    licenseNumber: "BMDC-17789", consultationFee: 40, joiningDate: "2020-02-03", employmentType: "Part-time",
    workingDays: ["Tue", "Wed", "Fri"], startTime: "11:00", endTime: "15:00", status: "Active", photo: "",
  },
  {
    id: "DOC-006", fullName: "Dr. Tanvir Ahmed", gender: "Male", dateOfBirth: "1982-05-08", bloodGroup: "O-",
    phone: "+880 1700 000006", email: "tanvir.ahmed@newlife.com", address: "3 River Bank Road", city: "Chattogram",
    specialization: "General Physician", department: "General Medicine", qualification: "MBBS, MRCP", experience: 12,
    licenseNumber: "BMDC-12044", consultationFee: 30, joiningDate: "2016-11-25", employmentType: "Full-time",
    workingDays: ["Sat", "Sun", "Mon", "Tue", "Wed"], startTime: "09:00", endTime: "17:00", status: "Inactive", photo: "",
  },
];

// Sample patients, written to server/data/patients.json the first time the server starts.
// Doctors are stored by ID only (DOC-001...). Names always come from the doctors list.
const visit = (date, doctorId, reason, diagnosis) => ({ date, doctorId, reason, diagnosis });
const admission = (admitDate, dischargeDate, ward, bed, reason, doctorId) => ({ admitDate, dischargeDate, ward, bed, reason, doctorId });
const record = (date, type, title, note) => ({ date, type, title, note });

export const seedPatients = [
  {
    id: "PAT-001", doctorId: "DOC-001", fullName: "Ahmad Wali", gender: "Male", dateOfBirth: "1985-04-12", bloodGroup: "B+",
    phone: "+93 700 112 233", address: "Kart-e-Parwan, Kabul", registrationDate: "2025-02-14",
    emergencyName: "Zahra Wali (Wife)", emergencyPhone: "+93 700 112 244", allergies: "Penicillin", status: "Active",
    photo: "", medicalHistory: "Hypertension (diagnosed 2021). Suspected stable angina (2025).",
    visits: [
      visit("2025-02-14", "DOC-001", "Chest discomfort on exertion", "Suspected stable angina"),
      visit("2025-09-03", "DOC-001", "Follow-up", "Controlled hypertension"),
      visit("2026-05-20", "DOC-006", "Fever and cough", "Viral upper respiratory infection"),
    ],
    admissions: [
      admission("2025-02-16", "2025-02-20", "Cardiac Ward", "B-04", "Angiography and observation", "DOC-001"),
    ],
    records: [
      record("2025-02-15", "Lab Report", "ECG and Lipid Profile", "Elevated LDL; ECG shows mild ST changes."),
      record("2025-02-17", "Radiology", "Coronary Angiography", "Mild single-vessel narrowing; medical management advised."),
      record("2025-09-03", "Prescription", "Cardiac medication", "Atorvastatin 20 mg and Amlodipine 5 mg daily."),
    ],
  },
  {
    id: "PAT-002", doctorId: "DOC-006", fullName: "Fatima Zahra", gender: "Female", dateOfBirth: "1992-09-03", bloodGroup: "O+",
    phone: "+93 799 223 344", address: "Dasht-e-Barchi, Kabul", registrationDate: "2025-03-02",
    emergencyName: "Hussain Ali (Husband)", emergencyPhone: "+93 799 223 355", allergies: "None", status: "Active",
    photo: "", medicalHistory: "Iron deficiency anemia (2025), improving.",
    visits: [
      visit("2025-03-02", "DOC-006", "Fatigue and headache", "Iron deficiency anemia"),
      visit("2025-06-18", "DOC-006", "Follow-up", "Anemia improving"),
    ],
    admissions: [],
    records: [
      record("2025-03-02", "Lab Report", "Complete Blood Count", "Hemoglobin 9.8 g/dL (low)."),
      record("2025-06-18", "Lab Report", "CBC Follow-up", "Hemoglobin 11.9 g/dL."),
    ],
  },
  {
    id: "PAT-003", doctorId: "DOC-002", fullName: "Mohammad Yasin", gender: "Male", dateOfBirth: "1970-01-20", bloodGroup: "A+",
    phone: "+93 777 334 455", address: "Shahr-e-Naw, Herat", registrationDate: "2024-11-18",
    emergencyName: "Abdul Basir Yasin (Son)", emergencyPhone: "+93 777 334 466", allergies: "None", status: "Active",
    photo: "", medicalHistory: "Hypertension for over 10 years, on Amlodipine.",
    visits: [
      visit("2024-11-18", "DOC-002", "Recurrent headaches and dizziness", "Hypertension-related headache"),
      visit("2025-04-09", "DOC-002", "Follow-up", "Blood pressure controlled"),
      visit("2026-08-12", "DOC-006", "Routine check-up", "Healthy; continue medication"),
    ],
    admissions: [
      admission("2025-01-07", "2025-01-10", "Male Ward", "B-11", "Hypertensive episode observation", "DOC-002"),
    ],
    records: [
      record("2024-11-18", "Radiology", "CT Scan - Head", "No acute abnormality."),
      record("2025-04-09", "Prescription", "Antihypertensive", "Amlodipine 5 mg daily."),
    ],
  },
  {
    id: "PAT-004", doctorId: "DOC-005", fullName: "Maryam Ahmadi", gender: "Female", dateOfBirth: "2001-06-15", bloodGroup: "AB+",
    phone: "+93 788 445 566", address: "Jada-e-Maiwand, Kandahar", registrationDate: "2026-01-10",
    emergencyName: "Gul Ahmad Ahmadi (Father)", emergencyPhone: "+93 788 445 577", allergies: "Aspirin", status: "Active",
    photo: "", medicalHistory: "Contact dermatitis (2026), resolved. Aspirin allergy.",
    visits: [
      visit("2026-01-10", "DOC-005", "Persistent skin rash", "Contact dermatitis"),
      visit("2026-02-24", "DOC-005", "Follow-up", "Rash resolved"),
    ],
    admissions: [],
    records: [
      record("2026-01-10", "Prescription", "Topical corticosteroid", "Hydrocortisone 1% cream twice daily for 10 days."),
    ],
  },
  {
    id: "PAT-005", doctorId: "DOC-004", fullName: "Ali Reza", gender: "Male", dateOfBirth: "1998-12-08", bloodGroup: "O-",
    phone: "+93 700 556 677", address: "Sar-e-Pul Road, Mazar-i-Sharif", registrationDate: "2025-07-21",
    emergencyName: "Mohammad Reza (Brother)", emergencyPhone: "+93 700 556 688", allergies: "None", status: "Inactive",
    photo: "", medicalHistory: "Right knee meniscus strain (2025), treated without surgery.",
    visits: [
      visit("2025-07-21", "DOC-004", "Knee pain after a fall", "Medial meniscus strain"),
      visit("2025-09-02", "DOC-004", "Follow-up", "Physiotherapy advised"),
    ],
    admissions: [
      admission("2025-07-22", "2025-07-25", "Orthopedic Ward", "B-07", "Knee MRI and immobilization", "DOC-004"),
    ],
    records: [
      record("2025-07-22", "Radiology", "MRI - Right Knee", "Grade I meniscus strain; no ligament tear."),
    ],
  },
  {
    id: "PAT-006", doctorId: "DOC-006", fullName: "Zainab Rahimi", gender: "Female", dateOfBirth: "1988-02-27", bloodGroup: "A-",
    phone: "+93 799 667 788", address: "Karte Se, Kabul", registrationDate: "2025-05-09",
    emergencyName: "Nasir Rahimi (Husband)", emergencyPhone: "+93 799 667 799", allergies: "Dust, Sulfa drugs", status: "Active",
    photo: "", medicalHistory: "Mild bronchial asthma since 2025. Hospitalized once for an asthma attack (December 2025).",
    visits: [
      visit("2025-05-09", "DOC-006", "Persistent cough and wheezing", "Mild bronchial asthma"),
      visit("2025-11-14", "DOC-006", "Asthma review", "Well controlled"),
    ],
    admissions: [
      admission("2025-12-02", "2025-12-05", "Female Ward", "B-03", "Acute asthma exacerbation", "DOC-006"),
    ],
    records: [
      record("2025-05-09", "Prescription", "Reliever inhaler", "Salbutamol inhaler as needed."),
      record("2025-05-10", "Radiology", "Chest X-Ray", "Clear lung fields."),
    ],
  },
  {
    id: "PAT-007", doctorId: "DOC-001", fullName: "Hamidullah Sediqi", gender: "Male", dateOfBirth: "1962-08-30", bloodGroup: "B-",
    phone: "+93 770 778 899", address: "Kama Road, Jalalabad", registrationDate: "2024-09-05",
    emergencyName: "Najibullah Sediqi (Son)", emergencyPhone: "+93 770 778 900", allergies: "None", status: "Inactive",
    photo: "", medicalHistory: "Mild congestive heart failure (2024), on long-term medication.",
    visits: [
      visit("2024-09-05", "DOC-001", "Shortness of breath", "Mild congestive heart failure"),
      visit("2025-02-11", "DOC-001", "Follow-up", "Stable on medication"),
    ],
    admissions: [
      admission("2024-09-06", "2024-09-13", "Cardiac Ward", "B-02", "Heart failure management", "DOC-001"),
    ],
    records: [
      record("2024-09-06", "Lab Report", "Cardiac Markers and Echocardiogram", "Reduced ejection fraction (40%)."),
      record("2025-02-11", "Prescription", "Heart failure medication", "Furosemide 40 mg and Carvedilol 6.25 mg."),
    ],
  },
  {
    id: "PAT-008", doctorId: "DOC-003", fullName: "Amina Noori", gender: "Female", dateOfBirth: "2015-03-18", bloodGroup: "O+",
    phone: "+93 786 889 900", address: "Taimani, Kabul", registrationDate: "2026-03-22",
    emergencyName: "Abdul Qadir Noori (Father)", emergencyPhone: "+93 786 889 911", allergies: "Peanuts", status: "Active",
    photo: "", medicalHistory: "Tonsillitis (March 2026). Peanut allergy. Vaccinations up to date.",
    visits: [
      visit("2026-03-22", "DOC-003", "Fever and sore throat", "Tonsillitis"),
      visit("2026-04-05", "DOC-003", "Follow-up", "Recovered"),
      visit("2026-10-10", "DOC-003", "Vaccination visit", "Routine immunization"),
    ],
    admissions: [],
    records: [
      record("2026-03-22", "Prescription", "Antibiotic course", "Amoxicillin 250 mg, three times daily for 7 days."),
      record("2026-10-10", "Vaccination", "Booster dose", "Td booster administered."),
    ],
  },
  {
    id: "PAT-009", doctorId: "DOC-004", fullName: "Abdul Rahman Karimi", gender: "Male", dateOfBirth: "1979-10-11", bloodGroup: "AB-",
    phone: "+93 700 990 011", address: "Aino Mina, Kandahar", registrationDate: "2025-10-30",
    emergencyName: "Sakina Karimi (Wife)", emergencyPhone: "+93 700 990 022", allergies: "None", status: "Active",
    photo: "", medicalHistory: "Lumbar disc strain (2025), improved with physiotherapy.",
    visits: [
      visit("2025-10-30", "DOC-004", "Lower back pain", "Lumbar disc strain"),
      visit("2026-01-15", "DOC-004", "Follow-up", "Improved with physiotherapy"),
    ],
    admissions: [],
    records: [
      record("2025-10-31", "Radiology", "X-Ray - Lumbar Spine", "Mild disc space narrowing at L4-L5."),
    ],
  },
  {
    id: "PAT-010", doctorId: "DOC-005", fullName: "Khadija Hashimi", gender: "Female", dateOfBirth: "1995-05-25", bloodGroup: "B+",
    phone: "+93 799 001 122", address: "Chaharrahi Qambar, Kabul", registrationDate: "2026-06-14",
    emergencyName: "Mustafa Hashimi (Brother)", emergencyPhone: "+93 799 001 133", allergies: "None", status: "Inactive",
    photo: "", medicalHistory: "Moderate acne vulgaris (2026).",
    visits: [
      visit("2026-06-14", "DOC-005", "Acne and skin sensitivity", "Moderate acne vulgaris"),
    ],
    admissions: [],
    records: [
      record("2026-06-14", "Prescription", "Acne treatment", "Benzoyl peroxide 2.5% gel every night."),
    ],
  },
];

// ---------------------------------------------------------------------------
// Laboratory patients: the 10 patients from the Laboratory / Blood Bank data,
// exactly as provided (names, ages, blood types, tests, results, dates, statuses).
// On first start the server adds them to patients.json (see runMigrations in index.js).
// ---------------------------------------------------------------------------
export const labPatients = [
  {
    id: "1", name: "Khalil Nader", age: 45, gender: "Male", bloodType: "B+",
    tests: [{ name: "Blood count", date: "2026-12-17", status: "Pending" }],
    results: {
      Hemoglobin: { value: "13.8 g/dL", status: "Normal" },
      Cholesterol: { value: "182 mg/dL", status: "Normal" },
      "Blood sugar": { value: "126 mg/dL", status: "High" },
      Platelets: { value: "250k /µL", status: "Normal" },
    },
    testsPerMonth: [12, 20, 17, 30, 26, 38],
  },
  {
    id: "2", name: "Halim Poya", age: 38, gender: "Male", bloodType: "A+",
    tests: [{ name: "Lipid profile", date: "2026-12-10", status: "Done" }],
    results: {
      Hemoglobin: { value: "14.2 g/dL", status: "Normal" },
      Cholesterol: { value: "210 mg/dL", status: "High" },
      "Blood sugar": { value: "95 mg/dL", status: "Normal" },
      Platelets: { value: "240k /µL", status: "Normal" },
    },
    testsPerMonth: [8, 10, 12, 9, 15, 14],
  },
  {
    id: "3", name: "Sara Ahmadi", age: 29, gender: "Female", bloodType: "O+",
    tests: [{ name: "Complete blood count", date: "2026-12-15", status: "Done" }],
    results: {
      Hemoglobin: { value: "12.9 g/dL", status: "Normal" },
      Cholesterol: { value: "170 mg/dL", status: "Normal" },
      "Blood sugar": { value: "88 mg/dL", status: "Normal" },
      Platelets: { value: "310k /µL", status: "Normal" },
    },
    testsPerMonth: [23, 8, 30, 19, 16, 37],
  },
  {
    id: "4", name: "Ahmad Karimi", age: 52, gender: "Male", bloodType: "AB+",
    tests: [{ name: "HbA1c", date: "2026-12-16", status: "Pending" }],
    results: {
      Hemoglobin: { value: "14.8 g/dL", status: "Normal" },
      Cholesterol: { value: "245 mg/dL", status: "High" },
      "Blood sugar": { value: "182 mg/dL", status: "High" },
      Platelets: { value: "225k /µL", status: "Normal" },
    },
    testsPerMonth: [11, 31, 36, 22, 11, 16],
  },
  {
    id: "5", name: "Fatima Rahimi", age: 34, gender: "Female", bloodType: "O-",
    tests: [{ name: "Iron panel", date: "2026-12-12", status: "Done" }],
    results: {
      Hemoglobin: { value: "10.4 g/dL", status: "Low" },
      Cholesterol: { value: "160 mg/dL", status: "Normal" },
      "Blood sugar": { value: "92 mg/dL", status: "Normal" },
      Platelets: { value: "380k /µL", status: "High" },
    },
    testsPerMonth: [14, 20, 16, 14, 20, 22],
  },
  {
    id: "6", name: "Yusuf Naseri", age: 61, gender: "Male", bloodType: "A-",
    tests: [{ name: "Lipid profile", date: "2026-12-14", status: "Done" }],
    results: {
      Hemoglobin: { value: "13.1 g/dL", status: "Normal" },
      Cholesterol: { value: "260 mg/dL", status: "High" },
      "Blood sugar": { value: "140 mg/dL", status: "High" },
      Platelets: { value: "205k /µL", status: "Normal" },
    },
    testsPerMonth: [14, 8, 11, 24, 24, 14],
  },
  {
    id: "7", name: "Maryam Sadiqi", age: 41, gender: "Female", bloodType: "B-",
    tests: [{ name: "Thyroid panel", date: "2026-12-17", status: "Pending" }],
    results: {
      Hemoglobin: { value: "12.2 g/dL", status: "Normal" },
      Cholesterol: { value: "190 mg/dL", status: "Normal" },
      "Blood sugar": { value: "99 mg/dL", status: "Normal" },
      Platelets: { value: "265k /µL", status: "Normal" },
    },
    testsPerMonth: [37, 30, 12, 16, 27, 32],
  },
  {
    id: "8", name: "Marwa Grami", age: 25, gender: "Female", bloodType: "AB-",
    tests: [{ name: "Blood count", date: "2026-12-11", status: "Done" }],
    results: {
      Hemoglobin: { value: "15 g/dL", status: "Normal" },
      Cholesterol: { value: "150 mg/dL", status: "Normal" },
      "Blood sugar": { value: "85 mg/dL", status: "Normal" },
      Platelets: { value: "290k /µL", status: "Normal" },
    },
    testsPerMonth: [35, 16, 29, 24, 23, 29],
  },
  {
    id: "9", name: "Shukriya Etemadi", age: 33, gender: "Female", bloodType: "O+",
    tests: [{ name: "Fasting glucose", date: "2026-12-09", status: "Done" }],
    results: {
      Hemoglobin: { value: "11.8 g/dL", status: "Low" },
      Cholesterol: { value: "205 mg/dL", status: "High" },
      "Blood sugar": { value: "168 mg/dL", status: "High" },
      Platelets: { value: "170k /µL", status: "Low" },
    },
    testsPerMonth: [32, 28, 11, 33, 11, 8],
  },
  {
    id: "10", name: "Bahram Naderi", age: 7, gender: "Male", bloodType: "A+",
    tests: [{ name: "Liver function", date: "2026-12-13", status: "Pending" }],
    results: {
      Hemoglobin: { value: "14 g/dL", status: "Normal" },
      Cholesterol: { value: "188 mg/dL", status: "Normal" },
      "Blood sugar": { value: "104 mg/dL", status: "Normal" },
      Platelets: { value: "255k /µL", status: "Normal" },
    },
    testsPerMonth: [11, 25, 8, 17, 24, 14],
  },
];

// Turns a laboratory patient into a record for patients.json.
// Nothing is changed or invented: details the laboratory data does not have
// (date of birth, phone, address...) are simply left empty.
export const toPatientRecord = (lab) => ({
  id: lab.id,
  fullName: lab.name,
  gender: lab.gender,
  age: lab.age,
  dateOfBirth: "",
  bloodGroup: lab.bloodType,
  phone: "",
  address: "",
  emergencyName: "",
  emergencyPhone: "",
  doctorId: "",
  allergies: "",
  medicalHistory: "",
  registrationDate: "",
  status: "Active",
  visits: [],
  admissions: [],
  records: [],
  tests: lab.tests,
  results: lab.results,
  testsPerMonth: lab.testsPerMonth,
});