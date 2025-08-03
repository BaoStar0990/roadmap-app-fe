const arrows = [
    { content: <i className="fa-solid fa-chevron-right"></i>, value: 'arrow' },
    { content: <i className="fa-solid fa-caret-right"></i>, value: 'arrowclosed' },
]

export default function EdgeArrow({ changeArrow }) {
    return (
        <>
            <div className="flex flex-row gap-2 mt-1">
                {arrows.map(item => <div className="size-7 rounded-sm cursor-pointer box-border flex items-center justify-center border"
                    onClick={() => changeArrow(item.value)}
                >
                    {item.content}
                </div>)}
            </div>

        </>
    )
}