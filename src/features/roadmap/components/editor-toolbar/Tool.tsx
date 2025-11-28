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
      className="relative w-[52px] flex flex-row gap-0 items-end justify-center"
    >
      {expand === group.name && (
        <div
          className="group absolute z-110 bottom-14 left-1/2 -translate-x-1/2 rounded-xl shadow-2xl
                  border border-gray-700 p-2 flex flex-col justify-start bg-gray-900 min-w-[160px]"
        >
          {group.items.map((item) => (
            <div
              key={item.type}
              className={`text-white grid grid-cols-[16px_28px_1fr] items-center gap-2
                                    px-3 py-2.5 cursor-pointer rounded-lg transition-all duration-150 hover:bg-blue-500 ${
                                      itemChooses.get(group.name)?.type ===
                                      item.type
                                        ? "bg-blue-600"
                                        : ""
                                    }`}
              onClick={() => {
                handleChooseItem(group.name, item);
                setExpand(null);
              }}
            >
              <div className="col-start-1 w-4 h-4 flex items-center justify-center">
                {itemChooses.get(group.name)?.label === item.label && (
                  <IoCheckmark className="w-4 h-4 text-white" />
                )}
              </div>
              <div className="col-start-2 text-lg">{item.img}</div>
              <div className="text-sm text-nowrap col-start-3 font-medium">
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
        className={`p-2.5 flex flex-row items-center gap-0.5 text-center cursor-pointer rounded-xl transition-all duration-150 ${
          expand === group.name 
            ? 'bg-blue-100 text-blue-600' 
            : 'hover:bg-gray-100 text-gray-600 hover:text-gray-800'
        }`}
      >
        <div className="text-xl">{itemChooses.get(group.name)?.img}</div>
        <span className="text-[10px] font-semibold bg-gray-200 text-gray-600 px-1.5 py-0.5 rounded-full">
          {group.items.length}
        </span>
      </div>
    </div>
  );
}

export default Tool;
