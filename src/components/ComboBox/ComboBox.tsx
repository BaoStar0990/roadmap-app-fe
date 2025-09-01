import { useState, type ReactNode } from "react";
import { IoMdArrowDropdown } from "react-icons/io";
import Button from "../Button/Button";

interface ComboboxProps {
  text?: string;
  icon?: ReactNode;
  iconPosition?: "left" | "right";
  backgroundColor?: string;
  textColor?: string;
  rounded?: number;
  border?: boolean;
  paddingTop?: number;
  paddingBottom?: number;
  hoverColor?: string;
}
function ComboBox({
  text,
  icon,
  iconPosition = "left",
  backgroundColor = "#FFFFFF",
  textColor = "#000000",
  rounded = 8,
  border = false,
  paddingTop = 3,
  paddingBottom = 3,
  hoverColor,
}: ComboboxProps) {
  const [isHover, setIsHover] = useState(false);
  const [onOpen, setOnOpen] = useState(false);
  return (
    <div
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      className={`flex flex-row items-center justify-center gap-2 rounded-[${rounded}px] 
            pl-[16px] pr-[16px] relative
               cursor-pointer ${border ? "border" : ""}`}
      onClick={() => setOnOpen(!onOpen)}
      style={{
        backgroundColor: isHover && hoverColor ? hoverColor : backgroundColor,
        paddingTop: paddingTop,
        paddingBottom: paddingBottom,
      }}
    >
      {icon && iconPosition === "left" && (
        <span style={{ color: textColor, width: "14px", height: "14px" }}>
          {icon}
        </span>
      )}
      <span style={{ color: textColor }}>{text}</span>
      {icon && iconPosition === "right" && (
        <span style={{ color: textColor, width: "14px", height: "14px" }}>
          {icon}
        </span>
      )}
      {
        <IoMdArrowDropdown
          style={{ color: "#979797", width: "16px", height: "16px" }}
        />
      }
      {onOpen && (
        <div
          className="absolute z-100 left-0 top-0 translate-y-1/2 bg-[#090B0C] flex flex-col justify-start
                    right-0 w-[150px] bg-[#090B0C] p-2 rounded-[8px] shadow-sm"
        >
          <Button
            text="Public"
            backgroundColor="#090B0C"
            hoverColor="#2c353a"
            textColor="#FFFFFF"
          />
          <Button
            text="Private"
            backgroundColor="#090B0C"
            hoverColor="#2c353a"
            textColor="#FFFFFF"
          />
          <Button
            text="Only"
            backgroundColor="#090B0C"
            hoverColor="#2c353a"
            textColor="#FFFFFF"
          />
        </div>
      )}
    </div>
  );
}

export default ComboBox;
