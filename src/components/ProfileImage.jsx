import { useState } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faUser, faUserDoctor } from "@fortawesome/free-solid-svg-icons";
import { photoUrl } from "../api/client.js";

// Shows a person's profile picture, or a default one when there is none.
// object-cover + a fixed square keeps any photo from being stretched or squashed.
// variant: "doctor" (blue doctor icon) or "patient" (grey person icon)
export default function ProfileImage({ photo, name = "", size = 40, variant = "patient", className = "" }) {
  const [brokenSrc, setBrokenSrc] = useState(null);
  const box = { width: size, height: size };
  const src = photoUrl(photo);

  if (src && brokenSrc !== src) {
    return (
      <img
        src={src}
        alt={`Profile picture of ${name}`}
        style={box}
        onError={() => setBrokenSrc(src)}
        className={`${className} shrink-0 rounded-full object-cover object-top`}
      />
    );
  }

  const doctor = variant === "doctor";
  return (
    <div
      role="img"
      aria-label={`Default profile picture${name ? ` for ${name}` : ""}`}
      style={{ ...box, fontSize: size * 0.5 }}
 className={`${className} shrink-0 rounded-full flex items-center justify-center bg-blue-100 text-blue-500`}
    >
      <FontAwesomeIcon icon={doctor ? faUserDoctor : faUser} />
    </div>
  );
}