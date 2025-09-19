const colors = [
  { name: "Blue", background: "#60a5fa", border: "#2563eb" },
  { name: "Red", background: "#f87171", border: "#dc2626" },
  { name: "Green", background: "#4ade80", border: "#16a34a" },
  { name: "Amber", background: "#fbbf24", border: "#d97706" },
];
type NodeColorProps = {
  bgColor: string;
  borderColor: string;
  onChange: (bbColor: string, borderColor: string) => void;
};

function NodeColor({ bgColor, borderColor, onChange }: NodeColorProps) {
  return (
    <div className="flex flex-row gap-2 mt-1">
      {colors.map((c) => (
        <div
          key={c.background}
          onClick={() => {
            onChange(c.background, c.border);
          }}
          style={{
            backgroundColor: c.background,
            ...(bgColor === c.background && borderColor === c.border
              ? {
                  borderColor: c.border,
                  borderWidth: "2px",
                  borderStyle: "solid",
                }
              : {}),
          }}
          className={`size-7 rounded-sm cursor-pointer box-border `}
        ></div>
      ))}
    </div>
  );
}

export default NodeColor;
