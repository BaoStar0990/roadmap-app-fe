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
      className={`w-full flex flex-row items-center justify-start gap-3
                  px-4 py-3 cursor-pointer rounded-xl mb-1 transition-all duration-200
                  ${
                    isClicked
                      ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-md shadow-blue-500/25"
                      : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                  }`}
      onClick={() => onClick()}
    >
      <span className={`text-lg ${isClicked ? "text-white" : "text-gray-500"}`}>
        {icon}
      </span>
      <span className="font-medium text-sm">{label}</span>
    </div>
  );
}

export default MenuItem;
