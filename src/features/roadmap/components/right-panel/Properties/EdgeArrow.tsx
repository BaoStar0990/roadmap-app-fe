import { useState } from "react";
import { TbArrowNarrowRight, TbArrowBigRight, TbMinus } from "react-icons/tb";

const arrows = [
  { 
    content: <TbMinus className="text-gray-600" />, 
    value: "none",
    label: "None"
  },
  { 
    content: <TbArrowNarrowRight className="text-gray-600" />, 
    value: "arrow",
    label: "Arrow"
  },
  {
    content: <TbArrowBigRight className="text-gray-600" />,
    value: "arrowclosed",
    label: "Filled"
  },
];

type EdgeArrowHelper = {
  changeArrow: (type: string) => void;
};

export default function EdgeArrow(func: EdgeArrowHelper) {
  const [selectedArrow, setSelectedArrow] = useState<string>("");

  const handleSelect = (value: string) => {
    setSelectedArrow(value);
    func.changeArrow(value);
  };

  return (
    <div className="flex gap-2">
      {arrows.map((item) => (
        <button
          key={item.value}
          onClick={() => handleSelect(item.value)}
          className={`
            flex flex-col items-center justify-center 
            w-14 h-12 rounded-lg 
            border-2 transition-all duration-200
            ${selectedArrow === item.value
              ? 'border-indigo-500 bg-indigo-50 shadow-md'
              : 'border-gray-200 bg-gray-50 hover:border-gray-300 hover:bg-white'
            }
          `}
          title={item.label}
        >
          <span className="text-lg">{item.content}</span>
          <span className="text-[10px] text-gray-500 mt-0.5">{item.label}</span>
        </button>
      ))}
    </div>
  );
}
