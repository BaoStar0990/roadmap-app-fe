const icons = [
    { content: <i className="fa-solid fa-minus"></i>, value: 0 },
    { content: <i className="fa-solid fa-ellipsis"></i>, value: 6 },
]

type EdgeStrokeHelper = {
    changeStroke: (val: number) => void;
};

export default function EdgeStroke(func: EdgeStrokeHelper) {
    return (
        <>
            <div className="flex flex-row gap-2 mt-1">
                {icons.map(icon =>
                    <div className="size-7 rounded-sm cursor-pointer box-border flex items-center justify-center border"
                        onClick={() => func.changeStroke(icon.value)}
                    >
                        {icon.content}
                    </div>)}
            </div>

        </>
    )
}