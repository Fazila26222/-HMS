import { useState } from "react";
export default function EventModal({ selectedDate, onClose, onSave }) {
  const [form, setForm] = useState({
    title: "",
    description: "",
    start: selectedDate,
    end: selectedDate,
    color: "#3788d8",
    type: "Private",
  });
  const colors = [
    "#3788d8",
    "#9b59b6",
    "#343a40",
    "#6610f2",
    "#dc3545",
    "#198754",
    "#fd7e14",
    "#e74c3c",
  ];
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };
  const handleSubmit = (e) => {
    e.preventDefault();
    if (!form.title.trim()) {
      return;
    }
    if (form.end < form.start) {
      alert("End date must be after start date");
      return;
    }
    const end = new Date(form.end + "T00:00:00");
    end.setDate(end.getDate() + 1);
    const endDate = `${end.getFullYear()}-${String(end.getMonth() + 1).padStart(2, "0")}-${String(end.getDate()).padStart(2, "0")}`;
    onSave({
      title: form.title.trim(),
      start: form.start,
      end: endDate,
      backgroundColor: form.color,
      borderColor: form.color,
      extendedProps: {
        description: form.description.trim(),
        type: form.type,
      },
    });
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <div className="bg-white w-full max-w-4xl rounded-xl shadow-xl overflow-hidden">
        {/* Header */}
        <div className="bg-blue-500 text-white px-6 py-4 flex justify-between">
          <h2 className="text-lg font-semibold">Add New Event</h2>
          <button
            type="button"
            onClick={onClose}
            className="text-xl hover:text-blue-900"
          >
            x
          </button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="p-6 space-y-5 max-h-[70vh] overflow-y-auto">
            <h3 className="font-semibold border-b pb-3">Details</h3>
            {/* Title */}
            <div>
              <label className="block mb-2 font-medium">Event Title *</label>
              <input
                type="text"
                name="title"
                required
                maxLength={100}
                value={form.title}
                onChange={handleChange}
                className="w-full border rounded-md p-3 outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            {/* Description */}
            <div>
              <label className="block mb-2 font-medium">Description</label>
              <textarea
                name="description"
                rows="3"
                maxLength={1000}
                value={form.description}
                onChange={handleChange}
                className="w-full border rounded-md p-3 outline-none focus:ring-2 focus:ring-blue-400"
              />
            </div>
            {/* Dates */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              <div>
                <label className="block mb-2 font-medium">Event From *</label>
                <input
                  type="date"
                  name="start"
                  required
                  value={form.start}
                  onChange={handleChange}
                  className="w-full border rounded-md p-3"
                />
              </div>
              <div>
                <label className="block mb-2 font-medium">Event To *</label>
                <input
                  type="date"
                  name="end"
                  required
                  min={form.start}
                  value={form.end}
                  onChange={handleChange}
                  className="w-full border rounded-md p-3"
                />
              </div>
            </div>
            {/* Colors */}
            <div>
              <label className="block mb-3 font-medium">Event Color</label>

              <div className="flex flex-wrap gap-3">
                {colors.map((color) => (
                  <button
                    key={color}
                    type="button"
                    onClick={() => setForm({ ...form, color })}
                    style={{
                      backgroundColor: color,
                    }}
                    aria-label={`Select color ${color}`}
                    aria-pressed={form.color === color}
                    className={`w-9 h-9 rounded-full border-2 ${
                      form.color === color
                        ? "ring-2 ring-gray-600 ring-offset-2"
                        : "border-white"
                    }`}
                  />
                ))}
              </div>
            </div>
            {/* Event Type */}
            <div>
              <label className="block mb-3 font-medium">Event Type</label>
              <div className="flex flex-wrap gap-5">
                {["Public", "Private", "All Pharmacist", "Protected"].map(
                  (type) => (
                    <label
                      key={type}
                      className="flex items-center gap-2 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name="type"
                        value={type}
                        checked={form.type === type}
                        onChange={handleChange}
                      />
                      {type}
                    </label>
                  ),
                )}
              </div>
            </div>
          </div>
          {/* Footer */}
          <div className="border-t p-4 flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-md border hover:bg-gray-100"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-5 py-2 rounded-md bg-blue-600 text-white hover:bg-blue-700"
            >
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
