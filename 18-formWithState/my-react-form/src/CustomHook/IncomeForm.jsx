import useForm from "./useForm";

const initialData = {
  amount: "",
  source: "",
};

const IncomeForm = () => {
  const { formData, handleSubmit, handleClear, handleChange } =
    useForm(initialData);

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
          id="amount"
          name="amount"
          type="number"
          step="any"
          min="0.01"
          value={formData.amount}
          placeholder="Enter amount..."
          onChange={handleChange}
          className="border border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-200 text-slate-700 p-1.5 rounded-lg"
          required
        />
      </div>

      <div className="flex flex-col mt-3">
        <label htmlFor="source" className="font-semibold">
          Source
        </label>
        <select
          id="source"
          name="source"
          value={formData.source}
          className="border border-blue-600 focus:outline-none focus:ring-1 focus:ring-blue-200 text-slate-700 p-1.5 rounded-lg"
          onChange={handleChange}
          required
        >
          <option value="" disabled>
            Choose Source
          </option>
          <option value="salary">Salary</option>
          <option value="scholarship">Scholarship</option>
          <option value="freelance">Freelance</option>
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

export default IncomeForm;