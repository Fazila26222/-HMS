import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faEye,
  faPenToSquare,
  faTrash,
  faUserDoctor,
} from "@fortawesome/free-solid-svg-icons";
import ProfileImage from "../../../components/ProfileImage.jsx";

export default function DoctorTable({ doctors, onView, onEdit, onDelete }) {
  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm overflow-hidden">
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead className="bg-blue-500 text-white">
            <tr>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">Doctor ID</th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">Doctor Name</th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">Specialization</th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">Department</th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap">Status</th>
              <th className="px-4 py-3 font-semibold whitespace-nowrap text-center">Actions</th>
            </tr>
          </thead>
          <tbody>
            {doctors.length === 0 ? (
              <tr>
                <td colSpan={6} className="px-4 py-10 text-center text-gray-500">
                  <FontAwesomeIcon
                    icon={faUserDoctor}
                    className="text-3xl text-gray-300 mb-2"
                  />
                  <p>No doctors found.</p>
                </td>
              </tr>
            ) : (
              doctors.map((doctor) => (
                <tr
                  key={doctor.id}
                  className="border-t border-gray-100 hover:bg-gray-100"
                >
                  <td className="px-4 py-3 text-gray-800 font-medium whitespace-nowrap">
                    {doctor.id}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex items-center gap-3">
                      <ProfileImage
                        photo={doctor.photo}
                        name={doctor.fullName}
                        size={36}
                        variant="doctor"
                      />
                      <span className="text-gray-800 font-medium">
                        {doctor.fullName}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                    {doctor.specialization}
                  </td>
                  <td className="px-4 py-3 text-gray-600 whitespace-nowrap">
                    {doctor.department}
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <span
                      className={`px-3 py-1 rounded-full text-xs font-semibold ${
                        doctor.status === "Active"
                          ? "bg-green-100 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}
                    >
                      {doctor.status}
                    </span>
                  </td>
                  <td className="px-4 py-3 whitespace-nowrap">
                    <div className="flex items-center justify-center gap-2">
                      <button
                        onClick={() => onView(doctor)}
                        title="View"
                        aria-label={`View ${doctor.fullName}`}
                        className="w-8 h-8 rounded-lg text-blue-500 hover:bg-blue-50 cursor-pointer"
                      >
                        <FontAwesomeIcon icon={faEye} />
                      </button>
                      <button
                        onClick={() => onEdit(doctor)}
                        title="Edit"
                        aria-label={`Edit ${doctor.fullName}`}
                        className="w-8 h-8 rounded-lg text-amber-600 hover:bg-amber-100 cursor-pointer"
                      >
                        <FontAwesomeIcon icon={faPenToSquare} />
                      </button>
                      <button
                        onClick={() => onDelete(doctor)}
                        title="Delete"
                        aria-label={`Delete ${doctor.fullName}`}
                        className="w-8 h-8 rounded-lg text-red-600 hover:bg-red-100 cursor-pointer"
                      >
                        <FontAwesomeIcon icon={faTrash} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}