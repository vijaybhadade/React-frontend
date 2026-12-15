import { useState } from "react";
import ChildForm from "./ChildForm";

const initialFormData = {
  amount: "",
  description: "",
};

const ParentForm = () => {
  const [formData, setFormData] = useState(initialFormData);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Submitted data:", formData);
    setFormData(initialFormData);
  };

  const handleReset = () => {
    setFormData(initialFormData);
  };

  return (
    <div className="min-h-72 w-full max-w-lg bg-white border border-slate-600 rounded-lg p-4 m-3">
      <h2 className="font-semibold text-lg mb-3">Expense Form</h2>

      <ChildForm
        formData={formData}
        handleChange={handleChange}
        handleSubmit={handleSubmit}
        handleReset={handleReset}
        inputClassName="focus:outline-none focus:ring-2 focus:ring-blue-700 rounded-lg border border-blue-600 px-3 py-1.5"
      />
    </div>
  );
};

export default ParentForm;