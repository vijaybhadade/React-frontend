const ChildForm = ({
  formData,
  handleChange,
  handleSubmit,
  handleReset,
  inputClassName = "",
}) => {
  return (
    <div className="flex flex-col justify-center items-center bg-blue-300 rounded-lg p-4">
      <form onSubmit={handleSubmit} className="w-full max-w-sm">
        <div className="flex flex-col mt-2">
          <label htmlFor="amount" className="font-semibold mb-1">
            Amount
          </label>
          <input
            id="amount"
            name="amount"
            type="number"
            step="any"
            value={formData.amount}
            onChange={handleChange}
            placeholder="Enter amount"
            className={inputClassName}
          />
        </div>

        <div className="flex flex-col mt-3">
          <label htmlFor="description" className="font-semibold mb-1">
            Description
          </label>
          <input
            id="description"
            name="description"
            type="text"
            value={formData.description}
            onChange={handleChange}
            placeholder="Enter description"
            className={inputClassName}
          />
        </div>

        <div className="flex flex-row gap-2 mt-5">
          <button
            type="submit"
            className="border border-blue-500 bg-blue-500 text-white font-semibold px-4 py-2 rounded-lg transition-transform duration-100 active:scale-95 hover:cursor-pointer"
          >
            Submit
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="border border-blue-500 bg-blue-500 text-white font-semibold px-4 py-2 rounded-lg transition-transform duration-100 active:scale-95 hover:cursor-pointer"
          >
            Reset
          </button>
        </div>
      </form>
    </div>
  );
};

export default ChildForm;