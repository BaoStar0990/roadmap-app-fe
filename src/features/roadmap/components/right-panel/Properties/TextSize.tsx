import { useEffect, useState } from "react";

const textSizes = [
  { name: "S", value: 12 },
  { name: "M", value: 14 },
  { name: "L", value: 18 },
  { name: "XL", value: 24 },
  { name: "XXL", value: 30 },
];

function TextSize({
  textSize,
  onTextSizeChange,
}: {
  textSize: number | string;
  onTextSizeChange?: (size: number | string) => void;
}) {
  const [size, setSize] = useState(textSize);

  useEffect(() => {
    if (onTextSizeChange) onTextSizeChange(size);
  }, [size]);

  return (
    <div>
      <div className="flex flex-row items-center gap-2 justify-between">
        <div className="font-thin text-sm text-gray-600 text-[14px]">
          TEXT SIZE
        </div>
        <input
          className=""
          type="number"
          value={size}
          onChange={(e) => {
            setSize(Number(e.target.value));
          }}
        />
      </div>
      <div className="flex flex-row gap-2 mt-1">
        {textSizes.map((ts) => (
          <div
            key={ts.name}
            onClick={() => setSize(ts.value)}
            className={`size-7 rounded-sm cursor-pointer text-center 
                box-border ${
                  size === ts.value
                    ? "border-black border bg-gray-100"
                    : "bg-gray-200"
                }`}
          >
            {ts.name}
          </div>
        ))}
      </div>
    </div>
  );
}

export default TextSize;
