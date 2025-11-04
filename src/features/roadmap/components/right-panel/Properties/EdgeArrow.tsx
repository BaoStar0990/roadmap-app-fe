const arrows = [
  { content: <i className="fa-solid fa-chevron-right"></i>, value: "arrow" },
  {
    content: <i className="fa-solid fa-caret-right"></i>,
    value: "arrowclosed",
  },
];

type EdgeArrowHelper = {
  changeArrow: (type: string) => void;
};

export default function EdgeArrow(func: EdgeArrowHelper) {
  return (
    <>
      <div className="flex flex-row gap-2 mt-1">
        {arrows.map((item) => (
          <div
            key={item.value}
            className="size-7 rounded-sm cursor-pointer box-border flex items-center justify-center border"
            onClick={() => func.changeArrow(item.value)}
          >
            {item.content}
          </div>
        ))}
      </div>
    </>
  );
}
