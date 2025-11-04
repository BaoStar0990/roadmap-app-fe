import { type ReactNode } from "react";
import { Controller, type Control, type Path } from "react-hook-form";

type Theme = "dark" | "light";
// eslint-disable-next-line @typescript-eslint/no-explicit-any
interface FloatingSelectProps<T extends Record<string, any>> {
  id: Path<T>;
  label: string;
  icon?: ReactNode;
  control: Control<T>;
  theme?: Theme;
  options: { value: string; label: string }[];
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export default function FloatingSelect<T extends Record<string, any>>({
  id,
  label,
  icon,
  control,
  theme = "light",
  options,
}: FloatingSelectProps<T>) {
  return (
    <Controller
      name={id}
      control={control}
      render={({ field, fieldState }) => {
        const isActive = field.value !== null || fieldState.isTouched;

        return (
          <div className="w-full mb-5">
            {/* Container select + floating label */}
            <div className="relative">
              <select
                id={id}
                {...field}
                value={field.value}
                className={`
                 ${
                   theme === "dark" ? "float-select-dark" : "float-select-light"
                 }
                `}
              >
                {/* <option value="" disabled hidden>
                  Select {label}
                </option> */}
                {options.map((option) => (
                  <option
                    key={option.value}
                    value={option.value}
                    className={`${theme === "dark" ? "" : ""}`}
                  >
                    {option.label}
                  </option>
                ))}
              </select>

              {/* Floating Label */}
              <label
                htmlFor={id}
                className={`
                 ${
                   theme === "dark"
                     ? "float-select-label-dark"
                     : "float-select-label-light"
                 } 
                  ${
                    isActive
                      ? `${
                          theme === "dark"
                            ? "float-select-label-dark-active"
                            : "float-select-label-light-active"
                        } `
                      : `${
                          theme === "dark"
                            ? "float-select-label-dark-unactive"
                            : "float-select-label-light-unactive"
                        } `
                  }
                `}
              >
                {label}
              </label>

              {/* Icon */}
              {icon && (
                <span
                  className={`${
                    theme === "dark"
                      ? "float-select-icon-dark"
                      : "float-select-icon-light"
                  }`}
                >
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
