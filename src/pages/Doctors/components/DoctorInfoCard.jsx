import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faXmark,
  faPenToSquare,
  faGraduationCap,
  faStethoscope,
  faBuilding,
  faBriefcaseMedical,
  faPhone,
  faEnvelope,
  faLocationDot,
  faMoneyBill1Wave,
  faClock,
  faCalendarDays,
  faIdBadge,
  faUser,
} from "@fortawesome/free-solid-svg-icons";
import ProfileImage from "../../../components/ProfileImage.jsx";

const formatDate = (value) =>
  value
    ? new Date(value).toLocaleDateString("en-GB", {
        day: "2-digit",
        month: "short",
        year: "numeric",
      })
    : "—";

function InfoItem({ icon, label, value }) {
  return (
    <div className="flex items-start gap-3">
      <div className="w-9 h-9 shrink-0 rounded-lg bg-blue-50 text-blue-500 flex items-center justify-center">
        <FontAwesomeIcon icon={icon} />
      </div>
      <div className="min-w-0">
        <p className="text-xs text-gray-500">{label}</p>
        <p className="text-gray-800 font-medium wrap-break-word">{value || "—"}</p>
      </div>
    </div>
  );
}

function Block({ title, children }) {
  return (
    <section>
      <h3 className="text-lg font-semibold text-gray-800 border-b border-gray-200 pb-2 mb-4">
        {title}
      </h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">{children}</div>
    </section>
  );
}

export default function DoctorInfoCard({ doctor, onClose, onEdit }) {
  const d = doctor;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
      <div className="w-full max-w-3xl max-h-[90vh] flex flex-col bg-white rounded-lg shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between bg-blue-500 rounded-t-lg px-6 py-4">
          <h2 className="text-xl font-bold text-white">Doctor Profile</h2>
          <button
            onClick={onClose}
            aria-label="Close"
            className="text-white hover:text-blue-100 text-xl cursor-pointer"
          >
            <FontAwesomeIcon icon={faXmark} />
          </button>
        </div>

        <div className="overflow-y-auto p-6 space-y-8">
          {/* Identity */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-4">
            <ProfileImage
              photo={d.photo}
              name={d.fullName}
              size={96}
              variant="doctor"
              className="ring-2 ring-gray-200"
            />
            <div>
              <h3 className="text-2xl font-bold text-gray-800">{d.fullName}</h3>
              <p className="text-gray-500">
                {d.specialization} · {d.department}
              </p>
              <div className="flex flex-wrap items-center gap-2 mt-2">
                <span className="px-3 py-1 rounded-full text-xs font-semibold bg-blue-50 text-blue-500">
                  {d.id}
                </span>
                <span
                  className={`px-3 py-1 rounded-full text-xs font-semibold ${
                    d.status === "Active"
                      ? "bg-green-100 text-green-700"
                      : "bg-red-100 text-red-700"
                  }`}
                >
                  {d.status}
                </span>
              </div>
            </div>
          </div>

          <Block title="Personal Information">
            <InfoItem icon={faUser} label="Gender" value={d.gender} />
            <InfoItem icon={faCalendarDays} label="Date of Birth" value={formatDate(d.dateOfBirth)} />
            <InfoItem icon={faIdBadge} label="Blood Group" value={d.bloodGroup} />
          </Block>

          <Block title="Professional Information">
            <InfoItem icon={faGraduationCap} label="Qualification" value={d.qualification} />
            <InfoItem icon={faStethoscope} label="Specialization" value={d.specialization} />
            <InfoItem icon={faBuilding} label="Department" value={d.department} />
            <InfoItem icon={faBriefcaseMedical} label="Experience" value={`${d.experience} years`} />
            <InfoItem icon={faIdBadge} label="License Number" value={d.licenseNumber} />
            {/* Change "$" below if you use another currency */}
            <InfoItem icon={faMoneyBill1Wave} label="Consultation Fee" value={`$${d.consultationFee}`} />
          </Block>

          <Block title="Contact Information">
            <InfoItem icon={faPhone} label="Phone" value={d.phone} />
            <InfoItem icon={faEnvelope} label="Email" value={d.email} />
            <InfoItem
              icon={faLocationDot}
              label="Address"
              value={[d.address, d.city].filter(Boolean).join(", ")}
            />
          </Block>

          <Block title="Working Information">
            <InfoItem icon={faBriefcaseMedical} label="Employment Type" value={d.employmentType} />
            <InfoItem icon={faCalendarDays} label="Joining Date" value={formatDate(d.joiningDate)} />
            <InfoItem icon={faCalendarDays} label="Working Days" value={(d.workingDays ?? []).join(", ")} />
            <InfoItem icon={faClock} label="Working Hours" value={`${d.startTime} - ${d.endTime}`} />
          </Block>
        </div>

        {/* Footer */}
        <div className="flex justify-end gap-3 border-t border-gray-200 bg-gray-50 rounded-b-lg px-6 py-4">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg border border-gray-300 text-gray-600 hover:bg-gray-100 cursor-pointer"
          >
            Close
          </button>
          <button
            onClick={() => onEdit(d)}
            className="px-4 py-2 rounded-lg bg-blue-500 hover:bg-blue-600 text-white flex items-center gap-2 cursor-pointer"
          >
            <FontAwesomeIcon icon={faPenToSquare} />
            Edit
          </button>
        </div>
      </div>
    </div>
  );
}