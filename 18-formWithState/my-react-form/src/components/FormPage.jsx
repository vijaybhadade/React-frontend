import { useState } from "react";

const FormPage = () => {
    const [fullname, setFullName] = useState();
    return (
        <div className="flex justify-center items-center ">
            <form action="" className=" border-2 m-4 border-slate-800 rounded-2xl py-3 px-5 hover:scale-105 hover:transition-shadow">
                <div className="flex flex-col mb-3">
                    <label htmlFor="name" className="font-semibold">FullName:</label>
                    <input
                        type="text"
                        value={fullname}
                        placeholder="Enter your fullname.."
                        required
                        onChange={()=>setFullName(!fullname)}
                        className="border border-slate-700 focus:border-blue-500 px-2 rounded-lg "

                    />
                </div>
                <div className="flex flex-col mb-3">
                    <label htmlFor="email" className="font-semibold">Email:</label>
                    <input
                        type="email"
                        placeholder="Enter email"
                        required
                        className="border border-slate-700 focus:border-blue-500 px-2 rounded-lg "
                    />
                </div>
                <div className="flex flex-col mb-3">
                    <label htmlFor="password" className="font-semibold">Password:</label>
                    <input
                        type="passsword"
                        placeholder="Enter your password.."
                        required
                        className="border border-slate-700 focus:border-blue-500 px-2 rounded-lg "

                    />
                </div>
                <div className="flex flex-row gap-2">
                    <button
                        className="border border-slate-800 px-3 font-semibold rounded-lg hover:cursor-pointer hover:bg-blue-300 hover:text-white"
                    >
                        Submit
                    </button>
                    <button
                        className="border border-slate-800 px-3 font-semibold rounded-lg hover:cursor-pointer hover:bg-red-300 hover:text-white"
                    >
                        Cancel
                    </button>
                </div>
            </form>
        </div>
    )
}

export default FormPage
