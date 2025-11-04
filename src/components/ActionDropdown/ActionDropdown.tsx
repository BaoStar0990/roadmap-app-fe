import React from "react";

interface ActionItem {
  icon: React.ReactNode;
  label: string;
  onClick: () => void;
}

interface ActionDropdownProps {
  isOpen: boolean;
  items: ActionItem[];
}

const ActionDropdown: React.FC<ActionDropdownProps> = ({ isOpen, items }) => {
  if (!isOpen) return null;

  return (
    <div
      className="absolute z-[200] top-full right-0 mt-2 flex flex-col justify-start
                 w-[150px] bg-[#090B0C] p-2 rounded-[8px] shadow-sm"
    >
      {items.map((item, index) => (
        <div
          key={index}
          onClick={item.onClick}
          className="text-white flex flex-row items-center justify-start gap-2
                     p-2 cursor-pointer hover:bg-[#2c353a]"
        >
          {item.icon}
          {item.label}
        </div>
      ))}
    </div>
  );
};

export default ActionDropdown;
