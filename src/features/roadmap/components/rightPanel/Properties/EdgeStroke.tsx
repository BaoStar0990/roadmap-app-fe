const icons = [
    { content: <i className="fa-solid fa-minus"></i>, value: 0 },
    { content: <i className="fa-solid fa-ellipsis"></i>, value: 6 },
]

export default function EdgeStroke({ changeStroke }) {
    return (
        <>
            <div className="flex flex-row gap-2 mt-1">
                {icons.map(icon =>
                    <div className="size-7 rounded-sm cursor-pointer box-border flex items-center justify-center border"
                        onClick={() => changeStroke(icon.value)}
                    >
                        {icon.content}
                    </div>)}
            </div>

        </>
    )
}