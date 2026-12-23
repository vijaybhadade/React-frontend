import { useState } from "react";

const ExpenseCategory = [
    "Food & Dining",
    "Groceries",
    "Transportation",
    "Housing & Rent",
    "Utilities",
    "Healthcare",
    "Shopping",
    "Entertainment",
    "Education",
    "Personal Care",
    "Travel",
    "EMI & Loans",
    "Insurance",
    "Family & Gifts",
];

const initialData = {
    amount: "",
    category: "",
    date: "",
    description: "",
};

const getTodayLocalISO = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, "0");
    const day = String(now.getDate()).padStart(2, "0");
    return `${year}-${month}-${day}`;
};

const parseLocalDate = (dateStr) => {
    const [year, month, day] = dateStr.split("-").map(Number);
    return new Date(year, month - 1, day);
};

const validateAmount = (amount) => {
    const trimmed = String(amount).trim();
    if (trimmed === "" || /[eE]/.test(trimmed)) {
        return "Invalid amount!";
    }

    const num = Number(trimmed);
    if (isNaN(num) || num <= 0) {
        return "Invalid amount!";
    }

    if (num > 100000) {
        return "Amount cannot exceed ₹1,00,000.";
    }

    const decimalPlaces = trimmed.split(".")[1]?.length || 0;
    if (decimalPlaces > 2) {
        return "Maximum 2 decimal places allowed";
    }

    return "";
};

const validateCategory = (category) => {
    if (category.trim() === "" || !ExpenseCategory.includes(category)) {
        return "Category is required!";
    }
    
    return "";
};

const validateDate = (date) => {
    if (!date) {
        return "Date must be selected!";
    }

    const selectedDate = parseLocalDate(date);
    const today = parseLocalDate(getTodayLocalISO());

    if (selectedDate > today) {
        return "Future dates are not allowed!";
    }

    return "";
};

const fieldValidators = {
    amount: validateAmount,
    category: validateCategory,
    date: validateDate,
};

const ExpenseForm = () => {
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [successMessage, setSuccessMessage] = useState("");
    const [formData, setFormData] = useState(initialData);

    const handleChange = (e) => {
        const { name, value } = e.target;

        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));

        if (touched[name] && fieldValidators[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: fieldValidators[name](value),
            }));
        }

        if (successMessage) {
            setSuccessMessage("");
        }
    };

    const handleBlur = (e) => {
        const { name, value } = e.target;
        setTouched((prev) => ({ ...prev, [name]: true }));

        if (fieldValidators[name]) {
            setErrors((prev) => ({
                ...prev,
                [name]: fieldValidators[name](value),
            }));
        }
    };

    const validateForm = () => {
        const newErrors = {
            amount: validateAmount(formData.amount),
            category: validateCategory(formData.category),
            date: validateDate(formData.date),
        };

        setErrors(newErrors);
        return Object.values(newErrors).every((error) => error === "");
    };

    const handleClear = () => {
        setFormData(initialData);
        setErrors({});
        setTouched({});
        setSuccessMessage("");
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        setTouched({
            amount: true,
            category: true,
            date: true,
        });

        const isValid = validateForm();
        if (!isValid) {
            setSuccessMessage("");
            return;
        }

        console.log("Form submitted successfully:", formData);
        setFormData(initialData);
        setErrors({});
        setTouched({});
        setSuccessMessage("Expense submitted successfully.");
    };

    return (
        <form
            noValidate
            onSubmit={handleSubmit}
            className="flex flex-col justify-center border-2 border-slate-950 w-full max-w-xl min-h-full bg-white p-4 rounded-lg"
        >
            <h1 className="text-2xl text-blue-600 font-bold justify-center flex underline">
                Expenses Form
            </h1>

            <div className="flex flex-col mt-3">
                <label htmlFor="amount" className="font-semibold">
                    Amount
                </label>
                <input
                    type="number"
                    id="amount"
                    name="amount"
                    step="0.01"
                    min="0.01"
                    max="100000"
                    placeholder="Enter amount..."
                    value={formData.amount}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="border border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-200 text-slate-700 p-1.5 rounded-lg"
                    required
                />
                {touched.amount && errors.amount && (
                    <p className="text-red-600 text-sm mt-1">{errors.amount}</p>
                )}
            </div>

            <div className="flex flex-col mt-3">
                <label htmlFor="category" className="font-semibold">
                    Category
                </label>
                <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="border border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-200 text-slate-700 p-1.5 rounded-lg"
                    required
                >
                    <option value="">Choose Category</option>
                    {ExpenseCategory.map((item) => (
                        <option value={item} key={item}>
                            {item}
                        </option>
                    ))}
                </select>
                {touched.category && errors.category && (
                    <p className="text-red-600 text-sm mt-1">{errors.category}</p>
                )}
            </div>

            <div className="flex flex-col mt-3">
                <label htmlFor="date" className="font-semibold">
                    Date
                </label>
                <input
                    type="date"
                    id="date"
                    name="date"
                    max={getTodayLocalISO()}
                    value={formData.date}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="border border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-200 text-slate-700 p-1.5 rounded-lg"
                    required
                />
                {touched.date && errors.date && (
                    <p className="text-red-600 text-sm mt-1">{errors.date}</p>
                )}
            </div>

            <div className="flex flex-col mt-3">
                <label htmlFor="description" className="font-semibold">
                    Description
                </label>
                <textarea
                    id="description"
                    name="description"
                    placeholder="Enter description"
                    value={formData.description}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    className="border border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-200 text-slate-700 p-1.5 rounded-lg"
                />
            </div>

            {successMessage && (
                <p className="text-green-600 text-sm font-medium mt-3">
                    {successMessage}
                </p>
            )}

            <div className="flex flex-row gap-3 mt-4">
                <button
                    type="submit"
                    className="border border-blue-900 bg-blue-500 text-white font-medium rounded-lg transition-transform hover:bg-blue-600 duration-150 active:scale-95 hover:cursor-pointer px-4 py-2"
                >
                    Submit
                </button>
                <button
                    type="button"
                    onClick={handleClear}
                    className="border border-red-900 bg-red-500 text-white font-medium rounded-lg transition-transform hover:bg-red-600 duration-150 active:scale-95 hover:cursor-pointer px-4 py-2"
                >
                    Clear
                </button>
            </div>
        </form>
    );
};

export default ExpenseForm;