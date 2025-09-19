import { IoCheckmark } from "react-icons/io5";
import type { Item, ItemGroup } from "./EditorToolbar";
import { useEffect } from "react";

interface ToolProps {
  group: ItemGroup;
  itemChooses: Map<string, Item>;
  expand: string | null | undefined;
  setExpand: (expand: string | null | undefined) => void;
  handleChooseItem: (groupName: string, item: Item) => void;
  handleDragStart: (event: React.DragEvent, nodeType: string) => void;
}
function Tool({
  group,
  itemChooses,
  expand,
  setExpand,
  handleChooseItem,
  handleDragStart,
}: ToolProps) {
  useEffect(() => {
    console.log(expand);
  }, [expand]);
  return (
    <div
      key={group.name}
      className="relative w-[50px] flex flex-row gap-0 items-end justify-center"
    >
      {expand === group.name && (
        <div
          className="group absolute z-110 bottom-10 -left-1/2 translate-x-1/3 rounded-[8px] shadow-xl
                  border p-2 flex flex-col justify-start bg-[#090B0C]"
        >
          {group.items.map((item) => (
            <div
              key={item.type}
              className={`text-white grid grid-cols-[14px_32px_1fr] justify-items-start content-center gap-1
                                    p-2 cursor-pointer rounded-[8px] hover:bg-[#0c8ce9] ${
                                      itemChooses.get(group.name)?.type ===
                                      item.type
                                        ? "bg-[#0c8ce9] group-hover:bg-transparent"
                                        : ""
                                    }`}
              onClick={() => {
                handleChooseItem(group.name, item);
                setExpand(null);
              }}
            >
              {itemChooses.get(group.name)?.label === item.label && (
                <IoCheckmark className="col-start-1 col-span-1 w-[12px] h-[12px]" />
              )}
              <div className="col-start-2 col-span-1">{item.img}</div>
              <div className="text-xs text-nowrap col-start-3">
                {item.label}
              </div>
            </div>
          ))}
        </div>
      )}
      <div
        key={group.name}
        onDragStart={(e) => {
          const type = itemChooses.get(group.name)?.type;
          if (type !== "all") handleDragStart(e, type || "default");
        }}
        onClick={() => setExpand(group.name)}
        draggable
        className="p-1  flex flex-row text-center hover:bg-gray-200 cursor-pointer rounded-sm"
      >
        <div>{itemChooses.get(group.name)?.img}</div>
        <span className="text-xs translate-y-1/2">{group.items.length}</span>
      </div>
    </div>
  );
}

export default Tool;
