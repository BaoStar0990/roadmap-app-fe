import { useState, type ReactNode } from "react";

interface ButtonProps {
  text?: string;
  onClick?: () => void;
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

function Button({
  text,
  onClick = () => {},
  icon,
  iconPosition = "left",
  backgroundColor = "#FFFFFF",
  textColor = "#000000",
  rounded = 8,
  border = false,
  paddingTop = 3,
  paddingBottom = 3,
  hoverColor,
}: ButtonProps) {
  const [isHover, setIsHover] = useState(false);
  return (
    <div
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
      className={`flex flex-row items-center justify-center gap-2 rounded-[${rounded}px] 
            pl-[16px] pr-[16px] 
               cursor-pointer ${border ? "border" : ""}`}
      onClick={onClick}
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
    </div>
  );
}

export default Button;
