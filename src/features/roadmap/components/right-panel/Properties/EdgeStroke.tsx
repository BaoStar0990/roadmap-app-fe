import { useState } from "react";

const strokes = [
    { 
        content: (
            <svg width="40" height="4" viewBox="0 0 40 4">
                <line x1="0" y1="2" x2="40" y2="2" stroke="currentColor" strokeWidth="2"/>
            </svg>
        ), 
        value: 0,
        label: "Solid"
    },
    { 
        content: (
            <svg width="40" height="4" viewBox="0 0 40 4">
                <line x1="0" y1="2" x2="40" y2="2" stroke="currentColor" strokeWidth="2" strokeDasharray="6,3"/>
            </svg>
        ), 
        value: 6,
        label: "Dashed"
    },
    { 
        content: (
            <svg width="40" height="4" viewBox="0 0 40 4">
                <line x1="0" y1="2" x2="40" y2="2" stroke="currentColor" strokeWidth="2" strokeDasharray="2,3"/>
            </svg>
        ), 
        value: 2,
        label: "Dotted"
    },
]

type EdgeStrokeHelper = {
    changeStroke: (val: number) => void;
};

export default function EdgeStroke(func: EdgeStrokeHelper) {
    const [selectedStroke, setSelectedStroke] = useState<number | null>(null);

    const handleSelect = (value: number) => {
        setSelectedStroke(value);
        func.changeStroke(value);
    };

    return (
        <div className="flex gap-2">
            {strokes.map((stroke) => (
                <button
                    key={stroke.value}
                    onClick={() => handleSelect(stroke.value)}
                    className={`
                        flex flex-col items-center justify-center 
                        px-3 py-2 rounded-lg 
                        border-2 transition-all duration-200
                        ${selectedStroke === stroke.value
                            ? 'border-indigo-500 bg-indigo-50 text-indigo-600 shadow-md'
                            : 'border-gray-200 bg-gray-50 text-gray-500 hover:border-gray-300 hover:bg-white'
                        }
                    `}
                    title={stroke.label}
                >
                    {stroke.content}
                    <span className="text-[10px] mt-1.5">{stroke.label}</span>
                </button>
            ))}
        </div>
    )
}