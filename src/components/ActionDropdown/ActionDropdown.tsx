import React from "react";
import { Link } from "react-router-dom";

interface ActionItem {
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
  to?: string;
  state?: unknown;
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
      onClick={(e) => e.stopPropagation()}
    >
      {items.map((item, index) => {
        const classes =
          "text-white flex flex-row items-center justify-start gap-2 p-2 cursor-pointer hover:bg-[#2c353a] rounded-md transition-colors";

        const handleClick = (e: React.MouseEvent) => {
          e.stopPropagation();
          if (item.onClick) {
            item.onClick();
          }
        };

        if (item.to) {
          return (
            <Link
              key={index}
              to={item.to}
              state={item.state}
              onClick={handleClick}
              className={classes}
            >
              {item.icon}
              {item.label}
            </Link>
          );
        }

        return (
          <button
            key={index}
            type="button"
            onClick={handleClick}
            className={classes}
          >
            {item.icon}
            {item.label}
          </button>
        );
      })}
    </div>
  );
};

export default ActionDropdown;
