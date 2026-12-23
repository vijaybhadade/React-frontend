import { ThemeContext } from "../context/ChangeContext";
import { useContext } from "react";

const ChangeTheme = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);
  return (
    <div className="flex justify-center items-center">
      <h1>Practice Page</h1>
      <div>
        <button
          type="button"
          onClick={toggleTheme}
          className={`border border-blue-700 rounded-lg py-2 px-4 font-semibold ${
            theme === "light" ? "bg-white text-black" : "bg-black text-white"
          }`}
        >
          Change Theme
        </button>
      </div>
    </div>
  );
};

export default ChangeTheme;
