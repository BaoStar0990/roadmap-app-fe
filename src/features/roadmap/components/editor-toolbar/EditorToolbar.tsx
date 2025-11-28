import React, { useState, type JSX } from "react";
import { BsTextParagraph } from "react-icons/bs";
import { HiOutlineViewGridAdd } from "react-icons/hi";
import { IoDocumentsOutline, IoTextOutline } from "react-icons/io5";
import { PiRectangleLight } from "react-icons/pi";
import { LuUndo2, LuRedo2 } from "react-icons/lu";
import { CustomeNodeTypes } from "../../../../constants/roadmap-config";
import Tool from "./Tool";
import { AiOutlineGroup } from "react-icons/ai";
import { useUndoRedoContext } from "../../context/UndoRedoContext";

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
  const { undo, redo, canUndo, canRedo } = useUndoRedoContext();
  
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
          className="absolute top-0 left-0 z-[99] w-full h-full"
          onClick={() => setExpand(null)}
        ></div>
      )}
      <div
        className="absolute rounded-2xl px-4 py-3 bottom-6 z-[100] left-1/2 -translate-x-1/2 
                  bg-white/95 backdrop-blur-sm flex flex-row items-stretch justify-center gap-2 
                  shadow-2xl border border-gray-200/50"
      >
        {/* Undo/Redo Buttons */}
        <div className="flex items-center gap-1">
          <button
            onClick={undo}
            disabled={!canUndo}
            className={`
              p-2.5 rounded-xl transition-all duration-200
              ${canUndo 
                ? 'hover:bg-gray-100 text-gray-700 hover:text-indigo-600 active:scale-95' 
                : 'text-gray-300 cursor-not-allowed'
              }
            `}
            title="Undo (Ctrl+Z)"
          >
            <LuUndo2 className="w-5 h-5" />
          </button>
          <button
            onClick={redo}
            disabled={!canRedo}
            className={`
              p-2.5 rounded-xl transition-all duration-200
              ${canRedo 
                ? 'hover:bg-gray-100 text-gray-700 hover:text-indigo-600 active:scale-95' 
                : 'text-gray-300 cursor-not-allowed'
              }
            `}
            title="Redo (Ctrl+Y / Ctrl+Shift+Z)"
          >
            <LuRedo2 className="w-5 h-5" />
          </button>
        </div>

        {/* Separator */}
        <div className="mx-1 w-[2px] h-8 self-center bg-gradient-to-b from-gray-200 to-gray-300 rounded-full"></div>

        {itemGroups.map((group) => (
          <div key={group.name} className="flex items-center">
            {group.name === "all" && (
              <div className="mx-2 w-[2px] h-8 bg-gradient-to-b from-gray-200 to-gray-300 rounded-full"></div>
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
