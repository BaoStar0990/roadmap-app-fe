import { useState, type ReactNode } from "react";
import { Controller, type Control, type Path } from "react-hook-form";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
interface FloatingInputProps<T extends Record<string, any>> {
  id: Path<T>;
  label: string;
  value?: string;
  type?: string;
  icon?: ReactNode;
  control?: Control<T>;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function FloatingInput<T extends Record<string, any>>({
  id,
  type = "text",
  label,
  icon,
  control,
}: FloatingInputProps<T>) {
  const [typeInput, setTypeInput] = useState(type);
  const [hidePassword, setHidePassword] = useState(true);
  const [isFocused, setIsFocused] = useState(false);
  
  return (
    <Controller
      name={id}
      control={control}
      render={({ field, fieldState }) => {
        const isActive = field.value !== "" || fieldState.isTouched || isFocused;
        const hasError = !!fieldState.error;
        
        return (
          <div className="w-full mb-4">
            {/* Container input + floating label */}
            <div className="relative group">
              {/* Background glow effect */}
              <div className={`
                absolute -inset-0.5 rounded-xl opacity-0 blur-sm transition-all duration-300
                ${isFocused ? "opacity-60" : "group-hover:opacity-30"}
                ${hasError ? "bg-red-500" : "bg-gradient-to-r from-cyan-500 to-blue-500"}
              `}></div>
              
              {/* Input container */}
              <div className={`
                relative bg-[#0a1628]/80 backdrop-blur-sm rounded-xl 
                border-2 transition-all duration-300
                ${hasError 
                  ? "border-red-500/50" 
                  : isFocused 
                    ? "border-cyan-400/80" 
                    : "border-gray-700/50 group-hover:border-gray-600/50"
                }
              `}>
                {/* Icon left */}
                {icon && (
                  <span className={`
                    absolute left-4 top-1/2 -translate-y-1/2 transition-colors duration-300
                    ${isFocused ? "text-cyan-400" : "text-gray-500"}
                  `}>
                    {icon}
                  </span>
                )}
                
                <input
                  type={typeInput}
                  id={id}
                  {...field}
                  onFocus={() => setIsFocused(true)}
                  onBlur={(e) => {
                    setIsFocused(false);
                    field.onBlur();
                    if (e.target.value === "") {
                      // Keep label up if there's a value
                    }
                  }}
                  className={`
                    w-full
                    bg-transparent
                    text-white
                    outline-none
                    py-3.5
                    text-sm
                    transition-all
                    duration-300
                    placeholder-transparent
                    ${icon ? "pl-11 pr-11" : "pl-4 pr-11"}
                  `}
                  placeholder={label}
                />
                
                {/* Floating Label */}
                <label
                  htmlFor={id}
                  className={`
                    absolute pointer-events-none
                    transition-all duration-300 ease-out
                    ${icon ? "left-11" : "left-4"}
                    ${isActive 
                      ? `-top-2.5 text-xs px-2 py-0.5 rounded-md ${hasError ? "text-red-400 bg-[#0a1628]" : "text-cyan-400 bg-[#0a1628]"}` 
                      : "top-3.5 text-sm text-gray-500"
                    }
                  `}
                >
                  {label}
                </label>

                {/* Eye icon for password */}
                {type === "password" && (
                  <button
                    type="button"
                    className={`
                      absolute right-4 top-1/2 -translate-y-1/2 
                      transition-colors duration-300 cursor-pointer
                      ${isFocused ? "text-cyan-400" : "text-gray-500 hover:text-gray-400"}
                    `}
                    onClick={() => {
                      setTypeInput(hidePassword ? "text" : "password");
                      setHidePassword(!hidePassword);
                    }}
                  >
                    {hidePassword ? (
                      <IoEyeOutline className="w-5 h-5" />
                    ) : (
                      <IoEyeOffOutline className="w-5 h-5" />
                    )}
                  </button>
                )}
                
                {/* Icon right (if not password) */}
                {!type.includes("password") && icon && (
                  <span className={`
                    absolute right-4 top-1/2 -translate-y-1/2 transition-colors duration-300
                    ${isFocused ? "text-cyan-400" : "text-gray-500"}
                  `}>
                  </span>
                )}
              </div>
            </div>

            {/* Error message */}
            {fieldState.error && (
              <div className="flex items-center gap-1.5 mt-2 ml-1">
                <div className="w-1 h-1 rounded-full bg-red-500"></div>
                <p className="text-red-400 text-xs font-medium">
                  {fieldState.error.message}
                </p>
              </div>
            )}
          </div>
        );
      }}
    />
  );
}
