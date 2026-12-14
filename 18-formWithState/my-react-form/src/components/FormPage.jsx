import { useState } from "react";

const initialFormData = {
    amount: "",
    category: "",
    description: "",
    date: ""
};

const existingExpense = {
    amount: "500",
    category: "Food & Dining",
    description: "Lunch",
    date: "2026-12-12"
};


const validateAmount = (amount) => {
    const num = Number(amount);
    if (amount === "" || isNaN(num) || num <= 0) {
        return "Invalid amount!";
    }
    if (num >= 100000) {
        return "Amount can not exceed 100000."
    }
    const decimalPlaces = amount.split(".")[1]?.length || 0;
    if (decimalPlaces > 2) {
        return "Maximum 2 decimal placed allowed!"
    }
    return "";
}

const validateCategory = (category) => {
    if (category.trim() === "") {
        return "Select any one option!";
    }
    return ""
}

const validateDate = (date, originalDate = null) => {
    if (!date) {
        return "Select date!";
    }
    if (originalDate && date < originalDate) {
        return "Selected date cannot be earlier than original date!";
    }
    const selectDate = new Date(date);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    if (selectDate > today) {
        return "Future date does not allowed!";
    }


    return "";
}



const FormPage = () => {

    const [formData, setFormData] = useState(initialFormData);
    const [errors, setErrors] = useState({});
    const [touched, setTouched] = useState({});
    const [isEditing, setIsEditing] = useState(false);


    const validationForm = () => {
        const newErrors = {
            amount: validateAmount(formData.amount),
            category: validateCategory(formData.category),
            date: isEditing ?validateDate(formData.date,existingExpense.date):validateDate(formData.date)
        };

        setErrors(newErrors);

        return Object.values(newErrors).every(error => error === "");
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

    const handleAmount = (e) => {
        const value = e.target.value;

        setFormData(prev => ({
            ...prev,
            amount: value
        }));

        const amountError = validateAmount(value);

        setErrors(prev => ({
            ...prev,
            amount: amountError
        }));

        setTouched(prev => ({
            ...prev,
            amount: true
        }));
    };

    const handleDate = (e) => {
        const value = e.target.value;

        setFormData(prev => ({
            ...prev,
            date: value
        }));

        const dateError = isEditing
            ? validateDate(value, existingExpense.date)
            : validateDate(value);

        setErrors(prev => ({
            ...prev,
            date: dateError
        }));

        setTouched(prev => ({
            ...prev,
            date: true
        }));
    };


    const handleSubmition = (e) => {
        e.preventDefault();
        setTouched({
            amount: true,
            category: true,
            date: true
        })
        const result = validationForm();
        if (!result) {
            return;
        }

        alert(`${formData.amount},${formData.category},${formData.description},${formData.date}`);
        setFormData(initialFormData);
        setErrors({});
        setTouched({});
    };
    return (
        <div className="flex justify-center items-center flex-col">
            <form onSubmit={handleSubmition} noValidate className=" border-2 m-4 border-slate-800 rounded-2xl py-3 px-5 hover:scale-105 hover:transition-shadow">
                <div className="flex flex-col mb-3">
                    <label htmlFor="amount" className="font-semibold">Amount</label>
                    <input
                        type="number"
                        value={formData.amount}
                        id="amount"
                        placeholder="Enter your amount.."
                        required
                        onChange={handleAmount}
                        className="border border-slate-700 focus:border-blue-500 px-2 rounded-lg "

                    />
                    {
                        touched.amount && errors.amount && (<p className="border mt-2 rounded-lg border-red-500 text-red-400 font-semibold">{errors.amount}</p>)
                    }
                </div>
                <div className="flex flex-col mb-3">
                    <label htmlFor="category" className="font-semibold">Category</label>
                    <select
                        type="text"
                        value={formData.category}
                        id="category"
                        placeholder="Enter your category"
                        required
                        onChange={(e) => {
                            const value = e.target.value;
                            const categoryError = validateCategory(value);

                            setFormData((prev) => ({ ...prev, category: value }));
                            setErrors((prev) => ({ ...prev, category: categoryError }));
                            setTouched((prev) => ({
                                ...prev,
                                category: true
                            }));
                        }}
                        className="border border-slate-700 focus:border-blue-500 px-2 rounded-lg "

                    >
                        <option value="">Select category</option>
                        <option value="Food & Dining">Food & Dining</option>
                        <option value="Groceries">Groceries</option>
                        <option value="Transport">Transport</option>
                    </select>
                    {
                        touched.category && errors.category && (<p className="border mt-2 rounded-lg font-semibold border-red-500 text-red-400">{errors.category}</p>)
                    }
                </div>
                <div className="flex flex-col mb-3">
                    <label htmlFor="description" className="font-semibold">Description(Optional)</label>
                    <input
                        type="text"
                        value={formData.description}
                        id="description"
                        placeholder="Enter your description"
                        onChange={(e) => setFormData((prev) => ({ ...prev, description: e.target.value }))}
                        className="border border-slate-700 focus:border-blue-500 px-2 rounded-lg "

                    />
                </div>
                <div className="flex flex-col mb-3">
                    <label htmlFor="date" className="font-semibold">Date</label>
                    <input
                        type="date"
                        value={formData.date}
                        id="date"
                        required
                        onChange={handleDate}
                        className="border border-slate-700 focus:border-blue-500 px-2 rounded-lg "

                    />
                    {
                        touched.date && errors.date && (<p className="border mt-2 rounded-lg border-red-500 text-red-400">{errors.date}</p>)
                    }
                </div>
                <div className="flex flex-row gap-2">
                    <button
                        type="submit"
                        className="border border-slate-800 px-3 font-semibold rounded-lg hover:cursor-pointer hover:bg-blue-300 hover:text-white"
                    >
                        Submit
                    </button>
                    <button
                        type="button"
                        onClick={handleReset}
                        className="border border-slate-800 px-3 font-semibold rounded-lg hover:cursor-pointer hover:bg-blue-300 hover:text-white"
                    >
                        Reset
                    </button>
                    <button
                        type="button"
                        onClick={handleEdit}
                        className="border border-slate-800 px-3 font-semibold rounded-lg hover:cursor-pointer hover:bg-blue-300 hover:text-white"
                    >
                        edit
                    </button>
                </div>
            </form>
            <div>
                <h3 className="text-3xl text-slate-700 font-bold mt-3">Current Form Data</h3>
                <div className="flex flex-col">
                    <span >{formData.amount}</span>
                    <span>{formData.category}</span>
                    <span>{formData.description}</span>
                    <span>{formData.date}</span>
                </div>
            </div>
        </div>
    )
}

export default FormPage
