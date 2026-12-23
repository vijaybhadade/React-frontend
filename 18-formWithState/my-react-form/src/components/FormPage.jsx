import { useState } from "react";

const initialFormData = {
  amount: "",
  category: "",
  description: "",
  date: "",
};

const existingExpense = {
  amount: "500",
  category: "Food & Dining",
  description: "Lunch",
  date: "2026-12-12",
};

const parseLocalDate = (dateStr) => {
  const [year, month, day] = dateStr.split("-").map(Number);
  return new Date(year, month - 1, day);
};

const validateAmount = (amount) => {
  const str = String(amount).trim();
  const num = Number(str);

  if (str === "" || Number.isNaN(num) || num <= 0) {
    return "Invalid amount!";
  }
  if (num >= 100000) {
    return "Amount cannot exceed 100000.";
  }
  const decimalPlaces = str.split(".")[1]?.length || 0;
  if (decimalPlaces > 2) {
    return "Maximum 2 decimal places allowed!";
  }
  return "";
};

const validateCategory = (category) => {
  if (category.trim() === "") {
    return "Select any one option!";
  }
  return "";
};

const validateDate = (date, originalDate = null) => {
  if (!date) {
    return "Select date!";
  }
  if (originalDate && date < originalDate) {
    return "Selected date cannot be earlier than original date!";
  }

  const selectDate = parseLocalDate(date);
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  if (selectDate > today) {
    return "Future date is not allowed!";
  }
  return "";
};

const FormPage = () => {
  const [formData, setFormData] = useState(initialFormData);
  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});
  const [isEditing, setIsEditing] = useState(false);

  const getFieldError = (field, value, editing = isEditing) => {
    switch (field) {
      case "amount":
        return validateAmount(value);
      case "category":
        return validateCategory(value);
      case "date":
        return editing
          ? validateDate(value, existingExpense.date)
          : validateDate(value);
      default:
        return "";
    }
  };

  const validationForm = () => {
    const newErrors = {
      amount: getFieldError("amount", formData.amount),
      category: getFieldError("category", formData.category),
      date: getFieldError("date", formData.date),
    };

    setErrors(newErrors);
    return Object.values(newErrors).every((error) => error === "");
  };

  const handleFieldChange = (field) => (e) => {
    const { value } = e.target;

    setFormData((prev) => ({ ...prev, [field]: value }));
    setTouched((prev) => ({ ...prev, [field]: true }));

    if (field === "amount" || field === "category" || field === "date") {
      const fieldError = getFieldError(field, value);
      setErrors((prev) => ({ ...prev, [field]: fieldError }));
    }
  };

  const handleReset = () => {
    setFormData(initialFormData);
    setErrors({});
    setTouched({});
    setIsEditing(false);
  };

  const handleEdit = () => {
    setFormData(existingExpense);
    setErrors({});
    setTouched({});
    setIsEditing(true);
  };

  const handleSubmition = (e) => {
    e.preventDefault();
    setTouched({
      amount: true,
      category: true,
      date: true,
    });

    if (!validationForm()) {
      return;
    }

    alert(
      `${formData.amount},${formData.category},${formData.description},${formData.date}`
    );
    handleReset();
  };

  return (
    <div className="flex justify-center items-center flex-col">
      <form
        onSubmit={handleSubmition}
        noValidate
        className="border-2 m-4 border-slate-800 rounded-2xl py-3 px-5"
      >
        <div className="flex flex-col mb-3">
          <label htmlFor="amount" className="font-semibold">
            Amount
          </label>
          <input
            type="number"
            value={formData.amount}
            id="amount"
            placeholder="Enter your amount.."
            required
            onChange={handleFieldChange("amount")}
            className="border border-slate-700 focus:border-blue-500 px-2 rounded-lg"
          />
          {touched.amount && errors.amount && (
            <p className="border mt-2 rounded-lg border-red-500 text-red-500 font-semibold px-2 py-1">
              {errors.amount}
            </p>
          )}
        </div>

        <div className="flex flex-col mb-3">
          <label htmlFor="category" className="font-semibold">
            Category
          </label>
          <select
            value={formData.category}
            id="category"
            required
            onChange={handleFieldChange("category")}
            className="border border-slate-700 focus:border-blue-500 px-2 rounded-lg"
          >
            <option value="">Select category</option>
            <option value="Food & Dining">Food & Dining</option>
            <option value="Groceries">Groceries</option>
            <option value="Transport">Transport</option>
          </select>
          {touched.category && errors.category && (
            <p className="border mt-2 rounded-lg font-semibold border-red-500 text-red-500 px-2 py-1">
              {errors.category}
            </p>
          )}
        </div>

        <div className="flex flex-col mb-3">
          <label htmlFor="description" className="font-semibold">
            Description (Optional)
          </label>
          <input
            type="text"
            value={formData.description}
            id="description"
            placeholder="Enter your description"
            onChange={handleFieldChange("description")}
            className="border border-slate-700 focus:border-blue-500 px-2 rounded-lg"
          />
        </div>

        <div className="flex flex-col mb-3">
          <label htmlFor="date" className="font-semibold">
            Date
          </label>
          <input
            type="date"
            value={formData.date}
            id="date"
            required
            onChange={handleFieldChange("date")}
            className="border border-slate-700 focus:border-blue-500 px-2 rounded-lg"
          />
          {touched.date && errors.date && (
            <p className="border mt-2 rounded-lg border-red-500 text-red-500 px-2 py-1">
              {errors.date}
            </p>
          )}
        </div>

        <div className="flex flex-row gap-2">
          <button
            type="submit"
            className="border border-slate-800 px-3 font-semibold rounded-lg hover:cursor-pointer hover:bg-blue-500 hover:text-white"
          >
            Submit
          </button>
          <button
            type="button"
            onClick={handleReset}
            className="border border-slate-800 px-3 font-semibold rounded-lg hover:cursor-pointer hover:bg-blue-500 hover:text-white"
          >
            Reset
          </button>
          <button
            type="button"
            onClick={handleEdit}
            className="border border-slate-800 px-3 font-semibold rounded-lg hover:cursor-pointer hover:bg-blue-500 hover:text-white"
          >
            Edit
          </button>
        </div>
      </form>

      <div>
        <h3 className="text-3xl text-slate-700 font-bold mt-3">
          Current Form Data
        </h3>
        <div className="flex flex-col">
          <span>{formData.amount}</span>
          <span>{formData.category}</span>
          <span>{formData.description}</span>
          <span>{formData.date}</span>
        </div>
      </div>
    </div>
  );
};

export default FormPage;