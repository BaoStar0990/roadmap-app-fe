import React, { useState, type JSX } from "react";
import { Icons } from "../../../../assets/icons";
import Tool from "./Tool";
import { HiOutlineViewGridAdd } from "react-icons/hi";

export interface Item {
  type: string;
  label: string;
  img: JSX.Element | string | null | JSX.Element;
}
export interface ItemGroup {
  name: string;
  items: Item[];
}

const itemGroups: ItemGroup[] = [
  {
    name: "reactangle",
    items: [
      {
        type: "rounded-rectangle",
        label: "Rounded Rectangle",
        img: <Icons.Shapes.RoundedRectangle />,
      },
      {
        type: "rounded-re",
        label: "Ro",
        img: Icons.Editor.AlignRight,
      },
      {
        type: "rounded-rect",
        label: "Rounde",
        img: Icons.Editor.Code,
      },
    ],
  },
  {
    name: "title",
    items: [
      {
        type: "rounded-rectangle",
        label: "Rounded ghg",
        img: <Icons.Shapes.RoundedRectangle />,
      },
    ],
  },
  {
    name: "all",
    items: [
      {
        type: "rounded-rectangle",
        label: "Rounded Rectangle",
        img: <Icons.Shapes.RoundedRectangle />,
      },
      {
        type: "rounded-re",
        label: "Ro",
        img: Icons.Editor.AlignRight,
      },
      {
        type: "rounded-rect",
        label: "Rounde",
        img: Icons.Editor.Code,
      },
      {
        type: "rounded-rectan",
        label: "Rounded ghg",
        img: <Icons.Shapes.RoundedRectangle />,
      },
    ],
  },
];
const itemChoosesInit: Map<string, Item> = new Map([
  [
    "reactangle",
    {
      type: "rounded-rectangle",
      label: "Rounded Rectangle",
      img: <Icons.Shapes.RoundedRectangle />,
    },
  ],
  [
    "title",
    {
      type: "rounded-rectangle",
      label: "Rounded ghg",
      img: <Icons.Shapes.RoundedRectangle />,
    },
  ],
  [
    "all",
    {
      type: "all",
      label: "all",
      img: <HiOutlineViewGridAdd />,
    },
  ],
]);

function EditorToolbar() {
  const [itemChooses, setItemChooses] =
    useState<Map<string, Item>>(itemChoosesInit);
  const [expand, setExpand] = useState<string | null>();
  const handleChooseItem = (groupName: string, item: Item) => {
    setItemChooses((prev) => {
      const newMap = new Map(prev);
      newMap.set(groupName, item);
      return newMap;
    });
  };

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    // Gán dữ liệu vào đối tượng drag
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  return (
    <div>
      {expand && (
        <div
          className="absolute top-0 left-0 z-99 w-full h-full"
          onClick={() => setExpand(null)}
        ></div>
      )}
      <div
        className="absolute border border-2 rounded-md p-2 bottom-8 z-100 left-1/2 -translate-x-1/2 
                  bg-white flex flex-row items-stretch justify-center gap-1 shadow-lg"
      >
        {itemGroups.map((group) => (
          <>
            {group.name === "all" && (
              <div className="m-1 w-[1px] grow bg-gray-300"></div>
            )}
            <Tool
              group={group}
              itemChooses={itemChooses}
              expand={expand}
              setExpand={setExpand}
              handleChooseItem={handleChooseItem}
              handleDragStart={onDragStart}
            />
          </>
        ))}
      </div>
    </div>
  );
}

export default EditorToolbar;
