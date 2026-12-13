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

const FormPage = () => {

    const [formData, setFormData] = useState(initialFormData);

    const validationForm = (amount, category, description, date) => {
        const num = Number(amount);
        if ( isNaN(num)||num <= 0) {
            alert("numbe must be number")
        }
        if (!category.trim()) {
            alert("Category mush  not be empty.")
        }
        if (!description.trim()) {
            alert("description must not be empty string.")
        }
        if (!date) {
            alert("must be change date");
        }
    }
    const result=validationForm();
    console.log(result);

    const handleSubmition = (e) => {
        e.preventDefault();
        alert(`${formData.amount},${formData.category},${formData.description},${formData.date}`);
        setFormData(initialFormData);
    };
    return (
        <div className="flex justify-center items-center flex-col">
            <form onSubmit={handleSubmition} className=" border-2 m-4 border-slate-800 rounded-2xl py-3 px-5 hover:scale-105 hover:transition-shadow">
                <div className="flex flex-col mb-3">
                    <label htmlFor="amount" className="font-semibold">Amount</label>
                    <input
                        type="number"
                        value={formData.amount}
                        id="amount"
                        placeholder="Enter your amount.."
                        required
                        onChange={(e) => setFormData((prev) => ({ ...prev, amount: e.target.value }))}
                        className="border border-slate-700 focus:border-blue-500 px-2 rounded-lg "

                    />
                </div>
                <div className="flex flex-col mb-3">
                    <label htmlFor="category" className="font-semibold">Category</label>
                    <input
                        type="text"
                        value={formData.category}
                        id="category"
                        placeholder="Enter your category"
                        required
                        onChange={(e) => setFormData((prev) => ({ ...prev, category: e.target.value }))}
                        className="border border-slate-700 focus:border-blue-500 px-2 rounded-lg "

                    />
                </div>
                <div className="flex flex-col mb-3">
                    <label htmlFor="description" className="font-semibold">Description</label>
                    <input
                        type="text"
                        value={formData.description}
                        id="description"
                        placeholder="Enter your description"
                        required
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
                        onChange={(e) => setFormData((prev) => ({ ...prev, date: e.target.value }))}
                        className="border border-slate-700 focus:border-blue-500 px-2 rounded-lg "

                    />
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
                        onClick={() => setFormData(initialFormData)}
                        className="border border-slate-800 px-3 font-semibold rounded-lg hover:cursor-pointer hover:bg-blue-300 hover:text-white"
                    >
                        Reset
                    </button>
                    <button
                        type="button"
                        onClick={() => setFormData(existingExpense)}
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
