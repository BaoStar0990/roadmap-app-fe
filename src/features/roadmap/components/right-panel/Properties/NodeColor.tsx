const colors = [
  // Blues
  { name: "Sky", background: "#7dd3fc", border: "#0284c7" },
  { name: "Blue", background: "#60a5fa", border: "#2563eb" },
  { name: "Indigo", background: "#818cf8", border: "#4f46e5" },
  // Purples
  { name: "Violet", background: "#a78bfa", border: "#7c3aed" },
  { name: "Purple", background: "#c084fc", border: "#9333ea" },
  { name: "Fuchsia", background: "#e879f9", border: "#c026d3" },
  // Pinks & Reds
  { name: "Pink", background: "#f472b6", border: "#db2777" },
  { name: "Rose", background: "#fb7185", border: "#e11d48" },
  { name: "Red", background: "#f87171", border: "#dc2626" },
  // Oranges & Yellows
  { name: "Orange", background: "#fb923c", border: "#ea580c" },
  { name: "Amber", background: "#fbbf24", border: "#d97706" },
  { name: "Yellow", background: "#facc15", border: "#ca8a04" },
  // Greens
  { name: "Lime", background: "#a3e635", border: "#65a30d" },
  { name: "Green", background: "#4ade80", border: "#16a34a" },
  { name: "Emerald", background: "#34d399", border: "#059669" },
  { name: "Teal", background: "#2dd4bf", border: "#0d9488" },
  // Neutrals
  { name: "Slate", background: "#94a3b8", border: "#475569" },
  { name: "Gray", background: "#9ca3af", border: "#4b5563" },
  { name: "White", background: "#ffffff", border: "#d1d5db" },
  { name: "Black", background: "#1f2937", border: "#111827" },
];

type NodeColorProps = {
  bgColor: string;
  borderColor: string;
  onChange: (bbColor: string, borderColor: string) => void;
};

function NodeColor({ bgColor, borderColor, onChange }: NodeColorProps) {
  return (
    <div className="grid grid-cols-5 gap-2 mt-2 p-2 bg-gray-50 rounded-lg">
      {colors.map((c) => (
        <div
          key={c.background}
          onClick={() => {
            onChange(c.background, c.border);
          }}
          title={c.name}
          style={{
            backgroundColor: c.background,
            borderColor: bgColor === c.background && borderColor === c.border ? c.border : 'transparent',
          }}
          className={`w-8 h-8 rounded-lg cursor-pointer box-border border-2 hover:scale-110 transition-transform shadow-sm hover:shadow-md ${
            bgColor === c.background && borderColor === c.border ? 'ring-2 ring-offset-1 ring-blue-500' : ''
          }`}
        ></div>
      ))}
    </div>
  );
}

export default NodeColor;
