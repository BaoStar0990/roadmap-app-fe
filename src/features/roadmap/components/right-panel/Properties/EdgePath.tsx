const types = [
    { content: 'A', value: 'default' },
    { content: 'B', value: 'straight' },
    { content: 'C', value: 'step' },
    { content: 'D', value: 'smoothstep' },
]

type EdgePathTypeHelper = {
    changeType: (type: string) => void;
};


export default function EdgePath(func: EdgePathTypeHelper) {
    return (
        <>
            <div className="flex flex-row gap-2 mt-1">
                {types.map(item =>
                    <div className="size-7 rounded-sm cursor-pointer box-border flex items-center justify-center border"
                        onClick={() => func.changeType(item.value)}
                    >
                        {item.content}
                    </div>)}
            </div>

        </>
    )
}