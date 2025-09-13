import { type ReactNode } from "react";
import { Controller, type Control, type Path } from "react-hook-form";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
interface FloatingSelectProps<T extends Record<string, any>> {
  id: Path<T>;
  label: string;
  icon?: ReactNode;
  control: Control<T>;
  options: { value: string; label: string }[];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function FloatingSelect<T extends Record<string, any>>({
  id,
  label,
  icon,
  control,
  options,
}: FloatingSelectProps<T>) {
  return (
    <Controller
      name={id}
      control={control}
      render={({ field, fieldState }) => {
        const isActive = field.value !== "" || fieldState.isTouched;

        return (
          <div className="w-full mb-5">
            {/* Container select + floating label */}
            <div className="relative">
              <select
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
                  appearance-none
                `}
              >
                <option value="" disabled hidden>
                  Select {label}
                </option>
                {options.map((option) => (
                  <option
                    key={option.value}
                    value={option.value}
                    className="bg-[#021731] text-white"
                  >
                    {option.label}
                  </option>
                ))}
              </select>

              {/* Floating Label */}
              <label
                htmlFor={id}
                className={`
                  absolute left-0
                  text-cyan-400
                  transition-all
                  duration-300
                  cursor-pointer
                  ${
                    isActive
                      ? "-top-3 text-sm"
                      : "top-2 text-base text-white/90"
                  }
                `}
              >
                {label}
              </label>

              {/* Icon */}
              {icon && (
                <span className="absolute right-0 top-1/2 -translate-y-1/2 text-cyan-400 pointer-events-none">
                  {icon}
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
