import { useState } from "react";

const initialFormData = {
  fullName: "",
  course: "",
  mode: "",

  facilities: [],
  reason: "",
};

const existingStudent = {
  fullName: "vikash Govaswami",
  course: "AI ML",
  mode: "offline",
  preferredPlatform: "",
  facilities: ["library"],
  reason: "This is very guidancefull coaching classes!"
};

const SecondForm = () => {
  const [formData, setFormData] = useState(initialFormData);

  const handleFullName = (e) => {
    setFormData((prev) => ({
      ...prev,
      fullName: e.target.value,
    }));
  };

  const handleCourse = (e) => {
    setFormData((prev) => ({
      ...prev,
      course: e.target.value,
    }));
  };

  const handleMode = (e) => {
    const value = e.target.value;
    setFormData((prev) => ({
      ...prev,
      mode: value,
      preferredPlatform: value === "online" ? prev.preferredPlatform : "",
    }));
  };

  // Toggle checkbox values inside the array
  const handleFacilities = (e) => {
    const { value, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      facilities: checked
        ? [...prev.facilities, value]
        : prev.facilities.filter((item) => item !== value),
    }));
  };

  const handleReason = (e) => {
    setFormData((prev) => ({
      ...prev,
      reason: e.target.value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const firstName = formData.fullName.trim().split(" ")[0];
    alert(`Thank you ${firstName} for your response!`);
    setFormData(initialFormData);
  };

  const handleClear = () => {
    setFormData(initialFormData);
  };

  const handleEdit = () => {
    setFormData(existingStudent);
  }

  return (
    <div className="flex justify-center items-center bg-blue-300 min-h-screen p-4">
      <form
        className="border-2 border-slate-950 h-full w-full  max-w-xl bg-white mt-5 p-4 rounded-lg"
        onSubmit={handleSubmit}
      >
        <h2 className="text-3xl text-slate-800 font-bold flex justify-center">
          Student Registration Form
        </h2>

        {/* Full Name */}
        <div className="flex flex-col mt-3">
          <label htmlFor="fullname" className="font-semibold">
            Student Name:
          </label>
          <input
            id="fullname"
            type="text"
            value={formData.fullName}
            placeholder="Enter your full name..."
            required
            onChange={handleFullName}
            className="border border-blue-600 focus:outline-none  focus:ring-1 focus:ring-blue-200 text-slate-700 p-1.5 rounded-lg"
          />
        </div>

        {/* Course Selection */}
        <div className="flex flex-col mt-3">
          <label htmlFor="course" className="font-semibold">
            Select Course:
          </label>
          <select
            id="course"
            value={formData.course}
            required
            onChange={handleCourse}
            className="border border-blue-600 focus:border-blue-600 text-slate-700 w-60 p-1.5 rounded-lg"
          >
            <option value="">Choose Course</option>
            <option value="FullStack">FullStack</option>
            <option value="Data Science">Data Science</option>
            <option value="AI ML">AI ML</option>
          </select>
        </div>

        {/* Learning Mode (Radio Buttons) */}
        <div className="flex flex-col mt-3">
          <span className="font-semibold">Learning Mode:</span>
          <div className="flex gap-4 mt-1">
            <label className="flex items-center gap-1.5">
              <input
                type="radio"
                name="mode"
                value="online"
                checked={formData.mode === "online"}
                onChange={handleMode}
                required
              />
              Online
            </label>
            <label className="flex items-center gap-1.5">
              <input
                type="radio"
                name="mode"
                value="offline"
                checked={formData.mode === "offline"}
                onChange={handleMode}
                required
              />
              Offline
            </label>
          </div>
          {
            formData.mode === "online" &&
            (
              <div className="flex flex-col">
                <label className="font-semibold">Preferred Meeting Platform</label>
                <select
                  name="preferredPlatform"
                  id="preferredPlatform"
                  value={formData.preferredPlatform}
                  required
                  onChange={(e) =>
                    setFormData((prev) => ({
                      ...prev,
                      preferredPlatform: e.target.value,
                    }))
                  } className="border border-blue-800 rounded-lg px-3 py-2  w-72 mt-2"  >preferredPlatform:
                  <option value="">Choose Platform</option>
                  <option value="Google Meet">Google Meet</option>
                  <option value="Zoom">Zoom</option>
                  <option value="Microsoft Teams">Microsoft Teams</option>
                </select>
              </div>
            )
          }
        </div>

        {/* Additional Facilities (Checkboxes) */}
        <div className="flex flex-col mt-3">
          <span className="font-semibold">Additional Facilities:</span>
          <div className="flex flex-col gap-1 mt-1">
            {[
              { label: "Library", value: "library" },
              { label: "Sports", value: "sports" },
              { label: "Computer Lab", value: "computer_lab" },
            ].map((facility) => (
              <label key={facility.value} className="flex items-center gap-1.5">
                <input
                  type="checkbox"
                  value={facility.value}
                  checked={formData.facilities.includes(facility.value)}
                  onChange={handleFacilities}
                />
                {facility.label}
              </label>
            ))}
          </div>
        </div>

        {/* Reason */}
        <div className="flex flex-col mt-3">
          <label htmlFor="reason" className="font-semibold">
            Why do you want to join:
          </label>
          <textarea
            id="reason"
            value={formData.reason}
            placeholder="Write your reason..."
            required
            onChange={handleReason}
            className="border border-blue-600 focus:border-blue-600 text-slate-700 p-1.5 rounded-xl"
          />
        </div>

        {/* Submit Button */}
        <div className="flex justify-center items-center mt-4 gap-3">
          <button
            type="submit"
            className="border border-blue-500 bg-blue-500 text-white font-semibold px-4 py-2 rounded-lg hover:bg-blue-600 cursor-pointer transition-transform duration-100 active:scale-95"
          >
            Register Student
          </button>
          <button
            type="button"
            onClick={handleClear}
            className="border border-red-900 bg-red-500 text-white font-medium rounded-lg transition-transform  hover:bg-red-600 duration-150 active:scale-95 hover:cursor-pointer px-4 py-2"
          >
            clear
          </button>
          <button
            type="button"
            onClick={handleEdit}
            className="border border-blue-900 bg-blue-500 text-white font-medium rounded-lg transition-transform  hover:bg-blue-600 duration-150 active:scale-95 hover:cursor-pointer px-4 py-2"
          >
            Edit
          </button>
        </div>
      </form>
    </div>
  );
};

export default SecondForm;