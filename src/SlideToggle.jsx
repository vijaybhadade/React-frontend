import { useState } from "react";

const SlideToggle = () => {
  const [toggle, setToggle] = useState(false);

  const handleToggle = () => {
    setToggle((prev) => !prev);
  };
  return (
    <div className="flex justify-center items-center">
      <div className="border border-slate-500 mt-6 h-30 w-50 p-3">
        <h1 className="font-semibold mb-3">SlideToggle</h1>
        <button
          type="button"
          onClick={handleToggle}
          aria-pressed={toggle}
          className={`relative h-7 w-15 hover:cursor-pointer rounded-lg transition-all duration-300  ${toggle ? "bg-blue-600" : "bg-slate-300"}`}
        >
          <span
            className={` absolute  h-7 w-7 left-1 rounded-full top-0  border-2 border-slate-500 bg-white transition-all duration-300 ${toggle ? "translate-x-7" : "translate-x-0"}`}
          ></span>
        </button>
        <p className="font-semibold mt-3">{toggle ? "ON" : "OFF"}</p>
      </div>
    </div>
  );
};

export default SlideToggle;
