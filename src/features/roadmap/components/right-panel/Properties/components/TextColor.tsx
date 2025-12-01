import { IoText } from "react-icons/io5";
import ColorPicker from "../ColorPicker";

const presetColors = [
  "#000000", "#374151", "#6b7280", "#9ca3af", "#ffffff",
  "#ef4444", "#f97316", "#eab308", "#22c55e", "#14b8a6",
  "#3b82f6", "#6366f1", "#8b5cf6", "#ec4899", "#f43f5e",
];

function TextColor({
  color,
  onChange,
}: {
  color: string;
  onChange: (color: string) => void;
}) {
  return (
    <div className="bg-gray-50 rounded-xl p-3">
      <div className="flex flex-row items-center justify-between mb-3">
        <div className="flex items-center gap-2">
          <IoText className="w-4 h-4 text-gray-500" />
          <span className="font-medium text-sm text-gray-700">Text Color</span>
        </div>
        <ColorPicker color={color} onChange={onChange} />
      </div>
      <div className="grid grid-cols-5 gap-1.5">
        {presetColors.map((c) => (
          <button
            key={c}
            onClick={() => onChange(c)}
            style={{ backgroundColor: c }}
            className={`w-full h-6 rounded-md cursor-pointer border transition-all hover:scale-105 ${
              color === c ? 'ring-2 ring-offset-1 ring-blue-500 border-transparent' : 'border-gray-200'
            } ${c === '#ffffff' ? 'border-gray-300' : ''}`}
          />
        ))}
      </div>
    </div>
  );
}

export default TextColor;
