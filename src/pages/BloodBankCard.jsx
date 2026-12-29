import { useState, useEffect } from "react";
import { Link } from "react-router";

const GROUPS = ["B+", "A+", "AB-", "AB+", "O-", "A-", "B-", "O+"];

const color = (n) =>
  n <= 2 ? "border-red-400 bg-red-50 text-red-600"
  : n <= 5 ? "border-orange-400 bg-orange-50 text-orange-600"
  : "border-gray-100 bg-gray-50 text-gray-800";

export default function BloodBankCard() {
  const [bags, setBags] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    fetch("http://localhost:3001/bbBags")
      .then((res) => {
        if (!res.ok) throw new Error();
        return res.json();
      })
      .then(setBags)
      .catch(() => setError(true));
  }, []);

  return (
    <div className="bg-white border border-gray-200 rounded-lg shadow-sm p-4">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-sm text-gray-600 uppercase">Blood Bank</h3>
        <Link to="/bloodbank" className="text-sm text-blue-600">Inventory</Link>
      </div>

      {error && <p className="text-xs text-red-600 mb-2">Could not load blood stock.</p>}

      <div className="grid grid-cols-4 gap-2">
        {GROUPS.map((g) => {
          const count = bags?.filter((b) => b.group === g).length;
          return (
            <div key={g} className={`border rounded text-center py-2 ${color(count ?? 99)}`}>
              <p className="text-xs font-semibold">{g}</p>
              <p className="font-bold">{count ?? "-"}</p>
            </div>
          );
        })}
      </div>
    </div>
  );
}