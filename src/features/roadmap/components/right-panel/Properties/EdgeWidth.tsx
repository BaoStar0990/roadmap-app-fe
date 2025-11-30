import { useState } from "react";

const widths = [
    { value: 1, label: "Thin" },
    { value: 2, label: "Normal" },
    { value: 3, label: "Medium" },
    { value: 4, label: "Bold" },
    { value: 6, label: "Extra" },
];

type EdgeWidthHelper = {
    changeWidth: (width: number) => void;
};

export default function EdgeWidth({ changeWidth }: EdgeWidthHelper) {
    const [selectedWidth, setSelectedWidth] = useState<number>(2);

    const handleSelect = (value: number) => {
        setSelectedWidth(value);
        changeWidth(value);
    };

    return (
        <div className="space-y-3">
            {/* Width Buttons */}
            <div className="flex gap-2">
                {widths.map((item) => (
                    <button
                        key={item.value}
                        onClick={() => handleSelect(item.value)}
                        className={`
                            flex flex-col items-center justify-center 
                            flex-1 py-2 rounded-lg 
                            border-2 transition-all duration-200
                            ${selectedWidth === item.value
                                ? 'border-indigo-500 bg-indigo-50 shadow-md'
                                : 'border-gray-200 bg-gray-50 hover:border-gray-300 hover:bg-white'
                            }
                        `}
                        title={item.label}
                    >
                        {/* Visual preview of line width */}
                        <div 
                            className={`
                                w-8 rounded-full bg-gray-600 transition-all duration-200
                                ${selectedWidth === item.value ? 'bg-indigo-600' : ''}
                            `}
                            style={{ height: `${item.value}px` }}
                        />
                        <span className={`
                            text-[10px] mt-1.5
                            ${selectedWidth === item.value ? 'text-indigo-600 font-medium' : 'text-gray-500'}
                        `}>
                            {item.label}
                        </span>
                    </button>
                ))}
            </div>

            {/* Slider for fine control */}
            <div className="px-1">
                <div className="flex items-center gap-3">
                    <input
                        type="range"
                        min="1"
                        max="10"
                        value={selectedWidth}
                        onChange={(e) => handleSelect(Number(e.target.value))}
                        className="flex-1 h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-indigo-500"
                    />
                    <div className="bg-indigo-100 text-indigo-700 px-2 py-1 rounded-md text-xs font-medium min-w-[40px] text-center">
                        {selectedWidth}px
                    </div>
                </div>
            </div>
        </div>
    );
}
