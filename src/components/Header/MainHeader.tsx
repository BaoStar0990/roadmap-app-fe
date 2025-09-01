import Navbar from "./Navbar";
import { FaBell } from "react-icons/fa";
function MainHeader() {
  return (
    <div className="relative z-10 flex justify-between items-center pl-30 pr-30 pt-10 p-4">
      <div className="flex gap-3 items-center">
        <img src="/images/logo-icon.png" className="w-[28px] h-auto" />
        <span className="text-white font-bold text-xl">Memap</span>
      </div>
      <Navbar />
      <div className="flex gap-2 justify-bettwen items-center">
        <FaBell className=" cursor-pointer h-[24px] w-[24px] text-[#ffff]" />
        <img
          className="cursor-pointer rounded-full w-[48px] h-[48px]"
          src="/images/avatar.png"
        ></img>
      </div>
    </div>
  );
}

export default MainHeader;
