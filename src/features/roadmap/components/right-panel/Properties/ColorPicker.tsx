import { useRef } from "react";

interface ColorPickerProps {
  color: string;
  onChange: (color: string) => void;
}
function ColorPicker({ color, onChange }: ColorPickerProps) {
  const inputRef = useRef<HTMLInputElement>(null);
  return (
    <div className="border-1 border-gray-400 rounded-sm flex items-center gap-2 hover:bg-gray-200">
      <input
        ref={inputRef}
        type="color"
        value={color}
        onChange={(e) => onChange(e.target.value)}
        className="w-8 h-6 p-0 rounded-sm"
      />
      <img
        src="/images/eyedropper.png"
        alt="Eyedropper"
        className="w-5 h-5 cursor-pointer"
        onClick={() => inputRef.current?.click()}
      />
    </div>
  );
}

export default ColorPicker;
