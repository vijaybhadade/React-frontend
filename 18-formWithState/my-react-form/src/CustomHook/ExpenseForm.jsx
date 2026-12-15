import useForm from "./useForm";

const ExpenseForm = () => {
  const { handleChange, handleSubmit, formData, handleClear } = useForm({
    amount: "",
    category: "",
  });

  return (
    <form
      onSubmit={handleSubmit}
      className="flex flex-col justify-center border-2 border-slate-950 w-full max-w-xl min-h-full bg-white p-4 rounded-lg"
    >
      <div className="flex flex-col mt-3">
        <label htmlFor="amount" className="font-semibold">
          Amount
        </label>
        <input
          type="number"
          id="amount"
          name="amount"
          step="any"
          min="0.01"
          placeholder="Enter amount..."
          value={formData.amount}
          onChange={handleChange}
          className="border border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-200 text-slate-700 p-1.5 rounded-lg"
          required
        />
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
          className="border border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-200 text-slate-700 p-1.5 rounded-lg"
          required
        >
          <option value="" disabled>
            Choose Category
          </option>
          <option value="rent">Rent</option>
          <option value="groceries">Groceries</option>
          <option value="recharge">Recharge</option>
        </select>
      </div>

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