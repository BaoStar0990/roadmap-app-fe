import { FaRegEdit } from "react-icons/fa";
import { IoEarthOutline, IoEyeOutline } from "react-icons/io5";
import { PiDotsThreeBold } from "react-icons/pi";
import Button from "../Button/Button";
import { IoMdArrowDropdown } from "react-icons/io";
import { useState } from "react";
import Acess from "../../features/roadmap/components/Acess/Acess";

function EditorHeader(props) {
  const [openAcess, setOpenAcess] = useState(false);

  return (
    <div className="pt-2 pb-2 pl-3 pr-3  border-b-1 border-[#676767] flex flex-row justify-between flex-wrap">
      {openAcess && (
        <div
          className="fixed inset-0 bg-black opacity-49 z-199"
          onClick={() => setOpenAcess(false)}
        ></div>
      )}
      {openAcess && (
        <div className="fixed z-200 inset-0 flex items-center justify-center  ">
          <Acess setOpen={setOpenAcess} />
        </div>
      )}
      <div className="">
        <div className="flex flex-row gap-1 items-center">
          <div className="font-bold text-[18px]">Front End</div>
          <FaRegEdit className="cursor-pointer" />
          <PiDotsThreeBold className="cursor-pointer" />
        </div>
        <div>Description for roadmap</div>
      </div>
      <div className="flex flex-row gap-3 pt-1 pb-1">
        <div
          onClick={() => setOpenAcess(true)}
          className="flex flex-row items-center justify-start gap-2 
                       text-[#979797] p-2  cursor-pointer hover:bg-[#f2f2f2]"
        >
          <IoEarthOutline className="w-[24px] h-[24px]" />
          Public
          <IoMdArrowDropdown className="w-[14px] h-[14px]" />
        </div>
        <Button
          text="Live View"
          icon={<IoEyeOutline />}
          backgroundColor="#157EFF"
          textColor="#FFFFFF"
          hoverColor="#157effda"
        />
      </div>
    </div>
  );
}

export default EditorHeader;
