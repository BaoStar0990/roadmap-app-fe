import { useState, type ReactNode } from "react";
import { Controller, type Control, type Path } from "react-hook-form";
import { IoEyeOffOutline, IoEyeOutline } from "react-icons/io5";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
interface StandardInputProps<T extends Record<string, any>> {
  id: Path<T>;
  label: string;
  value?: string;
  type?: string;
  icon?: ReactNode;
  required?: boolean;
  disable?: boolean;
  control?: Control<T>;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function StandardInput<T extends Record<string, any>>({
  id,
  type = "text",
  label,
  icon,
  required = false,
  disable = false,
  control,
}: StandardInputProps<T>) {
  const [typeInput, setTypeInput] = useState(type);
  const [hidePassword, setHidePassword] = useState(true);
  return (
    <Controller
      name={id}
      control={control}
      render={({ field, fieldState }) => {
        return (
          <div className="w-full mb-5">
            {/* Floating Label */}
            <label
              htmlFor={id}
              className={`
                  left-0 top-2
                  text-black
                  
                `}
            >
              {label} {required && <span className="text-red-500"> *</span>}
            </label>

            <div className="relative">
              {/* Input */}
              <input
                disabled={disable}
                type={typeInput}
                id={id}
                placeholder=" "
                {...field}
                className={`
                  w-full
                  pr-8
                  bg-transparent
                  border-1
                  border-gray-500
                  text-black
                  py-2
                  px-2
                  outline-none
                  text-base
                  rounded-md
                `}
              />

              {/* Icon (nếu có) */}
              {icon && (
                <span className="absolute right-0 top-1/2 -translate-y-1/2 text-cyan-400">
                  {icon}
                </span>
              )}
              {/* type password */}
              {type === "password" && (
                <span
                  className="absolute right-0 top-1/2 -translate-y-1/2  px-2 text-black"
                  onClick={() => {
                    setTypeInput(hidePassword ? "text" : "password");
                    setHidePassword(!hidePassword);
                  }}
                >
                  {hidePassword === true ? (
                    <IoEyeOutline />
                  ) : (
                    <IoEyeOffOutline />
                  )}
                </span>
              )}
            </div>

            {/* Error */}
            {fieldState.error && (
              <p className="text-red-500 text-sm mt-1">
                {fieldState.error.message}
              </p>
            )}
          </div>
        );
      }}
    />
  );
}
