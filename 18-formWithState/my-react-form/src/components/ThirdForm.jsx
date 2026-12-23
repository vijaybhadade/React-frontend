import { useState } from 'react'

const initialFormData = {
    amount: "",
    category: "",
}

const ThirdForm = () => {
    const [formData, setFormData] = useState(initialFormData);
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [successMessage, setSuccessMessage] = useState("");
    const [errorMessage, setErrorMessage] = useState("");

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
        if (errorMessage) setErrorMessage("");
        if (successMessage) setSuccessMessage("");
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        setIsSubmitting(true);
        setSuccessMessage("");
        setErrorMessage("");
        const shouldFail = false;

        try {
            // Simulate saving
            const message = await new Promise((resolve, reject) => {
                setTimeout(() => {
                    if (shouldFail) {
                        reject(new Error("Server connection failed"));
                    } else {
                        resolve("Expense saved successfully!");
                    }
                }, 2000);
            });

            setSuccessMessage(message);
            setFormData(initialFormData);

        } catch (error) {
            setErrorMessage("Failed to save expense!");
            console.error(error.message);

        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="flex flex-col justify-center items-center bg-blue-300 min-h-screen p-4 gap-4">
            <form
                className="border-2 border-slate-950 w-full max-w-xl bg-white p-6 rounded-lg shadow-sm"
                onSubmit={handleSubmit}
            >
                <div className="flex flex-col">
                    <label htmlFor="amount" className="font-semibold mb-1">
                        Amount
                    </label>
                    <input
                        id="amount"
                        name="amount"
                        type="number"
                        value={formData.amount}
                        placeholder="Enter expense amount..."
                        required
                        min="0.01"
                        step="0.01"
                        disabled={isSubmitting}
                        onChange={handleChange}
                        className="border border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200 text-slate-700 p-2 rounded-lg disabled:bg-slate-100"
                    />
                    
                </div>

                <div className="flex flex-col mt-4">
                    <label htmlFor="category" className="font-semibold mb-1">
                        Select Category:
                    </label>
                    <select
                        id="category"
                        name="category"
                        value={formData.category}
                        required
                        disabled={isSubmitting}
                        onChange={handleChange}
                        className="border border-blue-600 focus:outline-none focus:ring-2 focus:ring-blue-200 text-slate-700 p-2 rounded-lg disabled:bg-slate-100"
                    >
                        <option value="" disabled>Choose Category</option>
                        <option value="Food & Dining">Food & Dining</option>
                        <option value="Groceries">Groceries</option>
                        <option value="Transportation">Transportation</option>
                    </select>
                </div>

                <button
                    type="submit"
                    disabled={isSubmitting}
                    className={`mt-5 border border-blue-500 bg-blue-500 text-white font-semibold px-4 py-2 rounded-lg transition-transform duration-100 ${
                        isSubmitting
                            ? "opacity-60 cursor-not-allowed"
                            : "hover:bg-blue-600 active:scale-95 cursor-pointer"
                    }`}
                >
                    {isSubmitting ? "Saving..." : "Submit"}
                </button>
            </form>

            <div aria-live="polite" className="w-full max-w-xl">
                {successMessage && (
                    <div
                        role="status"
                        className="text-green-800 border border-green-500 rounded-lg p-3 bg-green-200 text-center font-medium"
                    >
                        {successMessage}
                    </div>
                )}
                {errorMessage && (
                    <div
                        role="alert"
                        className="text-red-800 border border-red-500 rounded-lg p-3 bg-red-200 text-center font-medium"
                    >
                        {errorMessage}
                    </div>
                )}
            </div>
        </div>
    )
}

export default ThirdForm
