import React, { useState } from 'react'

const Toggle = () => {
  const [toggle, setToggle] = useState(true);
  function dark() {
    setToggle(!toggle);
  }
  return (
    <div>
      <div className={`flex flex-col justify-center items-center h-screen transition-all duration-300 ${toggle ? "bg-white text-black" : "bg-black text-white"} gap-3`}>
        <div onClick={dark} className={`w-24 h-6  rounded-full bg-slate-600 relative transition-transform duration-300 transform flex items-center gap`}>
          <button  className={`absolute transition duration-200 ease-in ${toggle ? "translate-x-[2px]" : "translate-x-[75px]"}`} >{toggle ? " 🌙" : " ☀️"}</button></div>
        <div>
          <h1 className=' absolute ml-[-40px]'>{toggle ? "Dark Mode" : "Light Mode"}</h1>
        </div>


      </div>

    </div>
  )
}

export default Toggle;
// import { useState } from "react";

// function ThemeToggle() {
//   const [dark, setDark] = useState(false);

//   return (
//     <div
//       className={`h-screen flex flex-col items-center justify-center transition-all duration-300 ${
//         dark ? "bg-black text-white" : "bg-white text-black"
//       }`}
//     >
//       <button
//         onClick={() => setDark(!dark)}
//         className="px-6 py-2 mb-6 rounded-lg font-semibold bg-blue-500 text-white"
//       >
//         {dark ? "Light Mode ☀️" : "Dark Mode 🌙"}
//       </button>

//       <h1 className="text-3xl font-bold">
//         {dark ? "Dark Mode Enabled" : "Light Mode Enabled"}
//       </h1>
//     </div>
//   );
// }

// export default ThemeToggle;