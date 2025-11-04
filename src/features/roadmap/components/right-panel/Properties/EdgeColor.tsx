const colors = [
    { name: "Blue", color: "#60a5fa" },
    { name: "Red", color: "#f87171" },
    { name: "Green", color: "#4ade80" },
    { name: "Amber", color: "#fbbf24" },
];

type EdgeColorHelper = {
    changeColor: (type: string) => void;
};


export default function EdgeColor(func: EdgeColorHelper) {

    const onChange = (color: string) => {
        func.changeColor(color)
    }

    return (
        <div className="flex flex-row gap-2 mt-1">
            {colors.map((c) => (
                <div
                    key={c.color}
                    onClick={() => {
                        onChange(c.color);
                    }}
                    style={{
                        backgroundColor: c.color,
                        borderWidth: "2px",
                        borderStyle: "solid",
                    }}
                    className={`size-7 rounded-sm cursor-pointer box-border `}
                ></div>
            ))}
        </div>
    );
}
