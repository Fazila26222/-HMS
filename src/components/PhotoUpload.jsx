import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faCamera, faTrash } from "@fortawesome/free-solid-svg-icons";
import ProfileImage from "./ProfileImage.jsx";
import { resizeImageToDataUrl } from "../utiles/imageUtils.js";

const MAX_UPLOAD_MB = 10;

// Preview + Upload / Change / Remove buttons for a JPG profile picture.
// `value` is the current photo, `onChange(newValue)` gets a data URL, or "" when removed.
export default function PhotoUpload({ value, onChange, name, variant, onBusyChange }) {
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  const setBusyState = (state) => {
    setBusy(state);
    onBusyChange?.(state);
  };

  const handlePick = async (e) => {
    const file = e.target.files?.[0];
    e.target.value = ""; // lets the same file be chosen again later
    if (!file) return;

    const isJpeg = file.type === "image/jpeg" || /\.jpe?g$/i.test(file.name);
    if (!isJpeg) {
      setError("Please choose a JPG or JPEG picture.");
      return;
    }
    if (file.size > MAX_UPLOAD_MB * 1024 * 1024) {
      setError(`The picture is too large. Please choose one under ${MAX_UPLOAD_MB} MB.`);
      return;
    }

    setBusyState(true);
    try {
      onChange(await resizeImageToDataUrl(file));
      setError("");
    } catch (err) {
      setError(err.message || "Could not use this picture.");
    } finally {
      setBusyState(false);
    }
  };

  return (
    <section className="flex flex-col sm:flex-row sm:items-center gap-4">
      <ProfileImage photo={value} name={name} size={96} variant={variant} className="ring-2 ring-gray-200" />
      <div>
        <p className="text-sm font-medium text-gray-700 mb-2">Profile Picture</p>
        <div className="flex flex-wrap gap-2">
          <label
            className="px-3 py-2 rounded-lg border border-blue-500 text-blue-500 bg-white hover:bg-blue-50
            flex items-center gap-2 text-sm cursor-pointer focus-within:ring-2 focus-within:ring-blue-500"
          >
            <input type="file" accept="image/jpeg,.jpg,.jpeg" onChange={handlePick} className="sr-only" />
            <FontAwesomeIcon icon={faCamera} />
            {busy ? "Processing..." : value ? "Change Photo" : "Upload Photo"}
          </label>
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="px-3 py-2 rounded-lg text-sm text-gray-500 hover:text-red-600 hover:bg-red-50 flex items-center gap-2 cursor-pointer"
            >
              <FontAwesomeIcon icon={faTrash} className="text-xs" />
              Remove Photo
            </button>
          )}
        </div>
        <p className="text-xs text-gray-500 mt-2">JPG or JPEG only. The picture is resized automatically.</p>
        {error && <p className="text-sm text-red-600 mt-1">{error}</p>}
      </div>
    </section>
  );
}