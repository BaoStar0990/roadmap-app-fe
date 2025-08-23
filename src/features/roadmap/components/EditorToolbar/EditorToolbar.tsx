import { useState, type JSX } from "react";
import { Icons } from "../../../../assets/icons";

interface ItemGroup {
  name: string;
  items: {
    type: string;
    label: string;
    img: JSX.Element | string | null;
  }[];
}
const itemGroups: ItemGroup[] = [
  {
    name: "Chung",
    items: [
      {
        type: "rounded-rectangle",
        label: "Rounded Rectangle",
        img: Icons.Shapes.RoundedRectangle,
      },
    ],
  },
  {
    name: "Topic",
    items: [
      {
        type: "rounded-rectangle",
        label: "Rounded Rectangle",
        img: Icons.Shapes.RoundedRectangle,
      },
    ],
  },
];

function EditorToolbar() {
  const [openGroup, setOpenGroup] = useState<string[] | null>(["Chung"]);

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    // Gán dữ liệu vào đối tượng drag
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div className="absolute w-[200px] border bottom-8 z-100 left-1/2 -translate-x-1/2 bg-white">
      <div>
        {itemGroups.map((group) => (
          <div key={group.name} className="mt-4">
            <button
              onClick={() =>
                openGroup?.includes(group.name)
                  ? setOpenGroup(openGroup.filter((g) => g !== group.name))
                  : setOpenGroup([...(openGroup ?? []), group.name])
              }
              className="cursor-pointer text-gray-600 text-[14px]"
            >
              <span className="text-[12px]">
                {openGroup?.includes(group.name) ? "▲" : "▼"}{" "}
              </span>
              {group.name}
            </button>
            {openGroup?.includes(group.name) && (
              <div className="mt-2 flex flex-row flex-wrap content-between gap-4">
                {group.items.map((item) => (
                  <div
                    key={item.type}
                    onDragStart={(e) => onDragStart(e, item.type)}
                    draggable
                    className="p-1 text-center hover:bg-gray-200 cursor-pointer rounded-sm"
                  >
                    {item.img}
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}

export default EditorToolbar;
