import { CiDark } from "react-icons/ci";
import { LuSparkles } from "react-icons/lu";
import { HiBolt } from "react-icons/hi2";
import LogoNav from "./LogoNav";

const NavBar = () => {
  return (
    <nav className="flex fixed z-40 bg-[rgb(247,245,240)] w-full md:w-[calc(100%-100px)] xl:w-[calc(100%-230px)] ms-auto inset-x-0 flex-row justify-between items-center px-4 h-18.75 md:py-5 xl:px-10 border-b border-gray-300">
      {/* Left */}

      <div className="flex flex-row justify-between items-center gap-2">
        <button
          aria-label="Toggle menu"
          className=" flex flex-col justify-center items-center gap-1 border border-gray-300 rounded-md p-3 md:hidden"
        >
          <span className="w-4 h-0.5 bg-gray-900"></span>
          <span className="w-4 h-0.5 bg-gray-900"></span>
          <span className="w-4 h-0.5 bg-gray-900"></span>
        </button>

        <LogoNav
          style="flex flex-row justify-center items-center md:hidden"
          pStyleName="truncate w-[10ch] sm:w-full text-gray-900 transition-all duration-500 ease-in-out"
          pStylePara="hidden sm:inline text-[9px] text-gray-700 transition-all duration-300 ease-in-out"
        />

        <div className="hidden md:flex flex-row justify-center items-center gap-3">
          <p className="text-[rgb(107,100,90)] text-[10px] tracking-widest capitalize">
            workspace
          </p>
          <span className="text-gray-700">/</span>
          <p className="text-[rgb(26,24,22)] capitalize font-bold text-[12px]">
            General Lobby
          </p>
        </div>
      </div>

      {/* Right */}

      <div className="flex flex-row justify-between items-center gap-2 md:gap-6">
        <div className="hidden md:flex flex-row justify-center items-center gap-2">
          <div className="flex flex-col justify-center items-center p-2 bg-[#ECE8E0] rounded-xl">
            <HiBolt className="text-[#b87a35] w-4 h-4" />
          </div>
          <div className="flex flex-col justify-center">
            <p className="font-bold capitalize text-gray-900 md:text-[9px] xl:text-[11px]">
              Level 4
            </p>
            <p className="text-sm capitalize text-gray-700 md:text-[7px] xl:text-[9px]">
              Focus Free
            </p>
          </div>
          <div
            role="progressbar"
            aria-label="Level progress"
            aria-valuenow={70}
            aria-valuemin={0}
            aria-valuemax={100}
            className="hidden h-1 w-11 overflow-hidden rounded-full bg-[#ECE8E0] md:block"
          >
            <div className="h-full w-[70%] rounded-full bg-[#b87a35]" />
          </div>
        </div>
        <div className="pe-2">
          <button
            type="button"
            className="text-gray-900 capitalize cursor-pointer pe-2 md:text-[11px] xl:text-[12px]"
          >
            AR
          </button>
          <span className="text-gray-900 hidden md:inline">|</span>
          <button
            type="button"
            className="text-gray-900 cursor-pointer capitalize font-bold ps-2 hidden md:inline md:text-[11px] xl:text-[12px]"
          >
            EN
          </button>
        </div>
        <button
          type="button"
          aria-label="Toggle dark mode"
          className="p-2 rounded-md cursor-pointer text-gray-900 border border-gray-300"
        >
          <CiDark />
        </button>
        <button
          type="button"
          aria-label="Request custom mode"
          className="flex cursor-pointer items-center gap-2 rounded-md border border-gray-300 p-2 text-gray-900 transition-colors hover:bg-black/5 focus-visible:outline-2"
        >
          <LuSparkles />
          <span className="hidden text-xs font-bold text-gray-700 xl:inline">
            Request Custom Mode
          </span>
        </button>
      </div>
    </nav>
  );
};

export default NavBar;
