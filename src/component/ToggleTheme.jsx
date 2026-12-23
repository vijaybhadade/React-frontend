import { useContext } from "react";
import { ThemeContext } from "../context/ThemeContext";

const ToggleTheme = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <div className="flex justify-center items-center flex-col gap-4">
      <h1 className=" text-4xl font-semibold">This is main file</h1>
      <div
        className={`rounded-lg mt-5 h-40 w-full max-w-md border border-slate-500 p-4 transition-colors duration-300 ${
          theme === "dark" ? "bg-black text-white" : "bg-white text-black"
        }`}
      >
        <h1 className="mt-4 font-bold">My Dashboard</h1>

        <p className="mt-4 font-bold">Welcome to ExpenseWise</p>

        <button
          type="button"
          onClick={toggleTheme}
          className="rounded-lg font-semibold border border-blue-600 bg-blue-600 text-white w-full mt-2 px-4 py-2 hover:cursor-pointer transition-transform duration-100 active:scale-95"
        >
          Change Theme
        </button>
      </div>
    </div>
  );
};

export default ToggleTheme;
