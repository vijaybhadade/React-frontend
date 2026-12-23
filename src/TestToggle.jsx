import { useState } from "react";
const TestToggle = () => {
  const [toggle, setToggle] = useState(false);

  const handleToggle = () => {
    setToggle((prev) => !prev);
  };
  return (
    <div
      className={` h-40 w-70 m-3 border border-blue-300 flex justify-center items-center flex-col ${
        toggle ? "bg-slate-600 text-black  " : "bg-white text-black  "
      }`}
    >
      <p className="font-semibold mb-4">
        {toggle ? "dark mode Activated" : "light mode Activated"}
      </p>
      <button
        onClick={handleToggle}
        className="border border-blue-700 text-md font-semibold rounded-lg p-2 transition-transform duration-100 active:scale-95 hover:cursor-pointer bg-blue-400 hover:bg-blue-600"
      >
        {toggle ? " switch  to light " : " switch to dark"}
      </button>
    </div>
  );
};

export default TestToggle;
