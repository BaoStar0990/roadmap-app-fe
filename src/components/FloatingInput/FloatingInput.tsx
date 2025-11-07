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
  return (
    <Controller
      name={id}
      control={control}
      render={({ field, fieldState }) => {
        const isActive = field.value !== "" || fieldState.isTouched;
        return (
          <div className="w-full mb-5">
            {/* Container input + floating label */}
            <div className="relative">
              <input
                type={typeInput}
                id={id}
                {...field}
                className={`
            w-full
            pr-8
            bg-transparent
            border-b-2
            border-cyan-400
            focus:border-cyan-300
            text-white
            outline-none
            py-2
            text-base
            transition-colors
            duration-300
          `}
              />
              {/* Floating Label */}
              <label
                htmlFor={id}
                className={`
            absolute left-0 
            text-cyan-400
            transition-all
            duration-300
            cursor-text
            ${isActive ? "-top-3 text-sm" : "top-2 text-base text-white/90"}
          `}
              >
                {label}
              </label>

              {/* Icon user */}
              {icon && (
                <span className="absolute right-0 top-1/2 -translate-y-1/2 text-cyan-400">
                  {icon}
                </span>
              )}
              {/* type password */}
              {type === "password" && (
                <span
                  className="absolute right-0 top-1/2 -translate-y-1/2 text-cyan-400"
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
