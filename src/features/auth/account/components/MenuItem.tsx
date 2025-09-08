import React from "react";

function MenuItem({
  isClicked,
  onClick,
  icon,
  label,
}: {
  isClicked: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}) {
  return (
    <div
      className={`w-full flex flex-row items-center justify-start gap-2
                         px-5 py-2 cursor-pointer 
                          ${
                            isClicked
                              ? "bg-[#f2f2ef] border-r-2 border-black"
                              : "hover:bg-[#f7f7f7] hover:border-r-2 hover:border-[#dbdbd9]"
                          }`}
      onClick={() => onClick()}
    >
      {icon} {label}
    </div>
  );
}

export default MenuItem;
