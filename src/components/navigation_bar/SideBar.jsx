import LogoNav from "./LogoNav";
import { CiLock } from "react-icons/ci";
import { LuLayoutGrid, LuZap, LuHeadphones, LuBookOpen } from "react-icons/lu";
import { FaRegCircleQuestion } from "react-icons/fa6";
import { BsThreeDots } from "react-icons/bs";
import { useState } from "react";

const SideBar = () => {
  const [active, setActive] = useState("General Lobby");

  const workspace = [
    { id: 'general-lobby', name: "General Lobby", icon: <LuLayoutGrid />, isLocked: false },
    { id: 'focus-modes', name: "Focus modes", icon: <LuZap />, isLocked: true },
  ];

  const library = [
    { id: 'sound-presets', name: "Sound presets", icon: <LuHeadphones />, isLocked: true },
    { id: 'my-notes', name: "My notes", icon: <LuBookOpen />, isLocked: true },
  ];

  return (
    <div className="hidden md:flex flex-col fixed left-0 top-0 h-screen bg-[#EFECE6] md:w-25 xl:w-57.5 pt-5 px-3 xl:px-4 border-r border-[#E2DDD4]">
      <div className="flex flex-col w-full justify-start items-center xl:items-start gap-2 flex-1">
        <LogoNav
          style="flex flex-row max-xl:w-10 max-xl:h-10 gap-1.5"
          pStyleName="text-gray-900 hidden xl:inline transition-all duration-500 ease-in-out font-bold text-[17px]"
          pStylePara="hidden xl:inline text-[8px] font-medium uppercase tracking-[0.22em] text-[#736E66] transition-all duration-300 ease-in-out"
        />

        <div className="flex flex-col w-full justify-start items-center xl:items-start gap-6 mt-10">
          {/* Workspace */}
          <div className="flex flex-col w-full justify-start items-center xl:items-start gap-3">
            <p className="text-gray-500 text-[10px] uppercase tracking-wider font-semibold hidden xl:block px-2">
              your workspace
            </p>

            {workspace.map((item) => (
              <button
                aria-disabled={item.isLocked}
                key={item.id}
                aria-label={item.name}
                className={`flex flex-row w-full justify-center xl:justify-start items-center gap-2.5 px-2 py-3 rounded-lg ${active === item.id ? "bg-[#ECE8E0] border-l-2 font-bold border-[#B97C38]" : ""}`}
                onClick={() => {
                  if (!item.isLocked) {
                    setActive(item.id);
                  }
                }}
              >
                {item.icon}
                <p className="text-gray-700 text-sm text-start font-medium hidden xl:block flex-1 whitespace-nowrap">
                  {item.name}
                </p>
                {item.isLocked && (
                  <CiLock className="hidden xl:block w-4 h-4 shrink-0" />
                )}
              </button>
            ))}
          </div>

          {/* Library */}
          <div className="flex flex-col w-full justify-start items-center xl:items-start gap-3">
            <p className="text-gray-500 text-[10px] uppercase tracking-wider font-semibold hidden xl:block px-2">
              your library
            </p>

            {library.map((item) => (
              <button
                aria-disabled={item.isLocked}
                aria-label={item.name}
                key={item.id}
                className={`flex flex-row w-full justify-center xl:justify-start items-center gap-2.5 px-2 py-3 rounded-lg ${active === item.id ? "bg-[#ECE8E0] border-l-2 font-bold border-[#B97C38]" : ""}`}
                onClick={() => {
                  if (!item.isLocked) {
                    setActive(item.id);
                  }
                }}
              >
                {item.icon}
                <p className="text-gray-700 text-sm text-start font-medium hidden xl:block flex-1 whitespace-nowrap">
                  {item.name}
                </p>
                {item.isLocked && (
                  <CiLock className="hidden xl:block w-4 h-4 shrink-0" />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>

      <button className="flex-row gap-4 items-center mt-auto p-2 mb-2 hidden xl:flex">
        <FaRegCircleQuestion />
        <p className="text-gray-700 text-sm text-start font-medium">
          Help & support
        </p>
      </button>

      <div className="hidden xl:flex justify-center items-center gap-2 mt-auto p-2 border-t mb-2 border-gray-300">
        <div className="bg-gray-200 text-gray-700 p-2 rounded-full w-10 h-10 flex justify-center items-center border border-gray-300">
          F
        </div>
        <div className="flex-1">
          <p className="text-gray-700 text-sm font-medium">Focus explorer</p>
          <p className="text-gray-500 text-xs">Free plan</p>
        </div>
        <BsThreeDots />
      </div>
    </div>
  );
};

export default SideBar;
