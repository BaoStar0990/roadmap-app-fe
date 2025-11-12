import React, { useState, type JSX } from "react";
import { BsTextParagraph } from "react-icons/bs";
import { HiOutlineViewGridAdd } from "react-icons/hi";
import { IoDocumentsOutline, IoTextOutline } from "react-icons/io5";
import { PiRectangleLight } from "react-icons/pi";
import { CustomeNodeTypes } from "../../../../constants/roadmap-config";
import Tool from "./Tool";
import { AiOutlineGroup } from "react-icons/ai";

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
    name: "topic",
    items: [
      {
        type: CustomeNodeTypes.RECTANGLE_TOPIC,
        label: "Reactangle topic",
        img: <PiRectangleLight />,
      },
    ],
  },
  {
    name: "label",
    items: [
      {
        type: CustomeNodeTypes.LABEL,
        label: "Label",
        img: <IoTextOutline />,
      },
      {
        type: CustomeNodeTypes.LABELED_GROUP,
        label: "Labeled group",
        img: <AiOutlineGroup />,
      },
    ],
  },
  {
    name: "paragraph",
    items: [
      {
        type: CustomeNodeTypes.PARAGRAPH,
        label: "Paragraph",
        img: <BsTextParagraph />,
      },
    ],
  },
  {
    name: "resource",
    items: [
      {
        type: CustomeNodeTypes.RESOURCE,
        label: "Resource",
        img: <IoDocumentsOutline />,
      },
    ],
  },
  {
    name: "all",
    items: [
      {
        type: CustomeNodeTypes.RECTANGLE_TOPIC,
        label: "Reactangle topic",
        img: <PiRectangleLight />,
      },
      {
        type: CustomeNodeTypes.LABEL,
        label: "Label",
        img: <IoTextOutline />,
      },
      {
        type: CustomeNodeTypes.LABELED_GROUP,
        label: "Labeled group",
        img: <AiOutlineGroup />,
      },
      {
        type: CustomeNodeTypes.PARAGRAPH,
        label: "Paragraph",
        img: <BsTextParagraph />,
      },
      {
        type: CustomeNodeTypes.RESOURCE,
        label: "Resource",
        img: <IoDocumentsOutline />,
      },
    ],
  },
];
const itemChoosesInit: Map<string, Item> = new Map([
  [
    "topic",
    {
      type: CustomeNodeTypes.RECTANGLE_TOPIC,
      label: "Reactangle topic",
      img: <PiRectangleLight />,
    },
  ],
  [
    "label",
    {
      type: CustomeNodeTypes.LABEL,
      label: "Label",
      img: <IoTextOutline />,
    },
  ],
  [
    "paragraph",
    {
      type: CustomeNodeTypes.PARAGRAPH,
      label: "Paragraph",
      img: <BsTextParagraph />,
    },
  ],
  [
    "resource",
    {
      type: CustomeNodeTypes.RESOURCE,
      label: "Resource",
      img: <IoDocumentsOutline />,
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
          <div key={group.name}>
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
          </div>
        ))}
      </div>
    </div>
  );
}

export default EditorToolbar;
