import type { XYPosition } from "@xyflow/react";
import { useState, type CSSProperties } from "react";
import type { NodeData } from "../../../../types/Node";
import Properties from "./Properties/Properties";
import Content from "./Content/Content";

interface RightNodePanelProps {
  id: string;
  data: NodeData;
  position: XYPosition;
  measured?: { width?: number; height?: number };
  style: CSSProperties | undefined;
}

function RightNodePanel(props: RightNodePanelProps) {
  const { id, data } = props;
  const [activeTab, setActiveTab] = useState("properties");
  return (
    <div className="h-full w-full p-4">
      <div className="flex flex-col gap-4">
        <div className="flex flex-row gap-4">
          <button
            onClick={() => setActiveTab("properties")}
            className={`cursor-pointer rounded-lg pr-2 pl-2 pt-1 pb-1  ${
              activeTab === "properties"
                ? "bg-gray-200 font-bold"
                : "hover:bg-gray-200"
            }`}
          >
            Properties
          </button>
          <button
            onClick={() => setActiveTab("content")}
            className={`cursor-pointer rounded-lg pr-2 pl-2 pt-1 pb-1 ${
              activeTab === "content"
                ? "bg-gray-200 font-bold"
                : "hover:bg-gray-200"
            }`}
          >
            Content
          </button>
        </div>
        <div>
          {activeTab === "properties" ? (
            <div>
              <Properties {...props} />
            </div>
          ) : (
            <div>
              <Content id={id} content={data.content} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default RightNodePanel;
