import type { XYPosition } from "@xyflow/react";
import { useUpdateNode } from "../../../hooks/useUpdateNode";
import type { NodeData } from "../../../types/Node";
import BackgroundNode from "./BackgroundNode";
import BorderNode from "./BorderNode";
import Dimension from "./Dimension";
import NodeColor from "./NodeColor";

interface PropertiesProps {
  id: string;
  data: NodeData;
  position: XYPosition;
  measured?: { width?: number; height?: number };
}

function Properties({ id, data, position, measured }: PropertiesProps) {
  const updateNode = useUpdateNode();

  const handleSetColor = (bg: string, border: string) => {
    updateNode(id, (node) => ({
      ...node,
      data: {
        ...node.data,
        styles: {
          ...node.data.styles,
          backgroundColor: bg,
          borderColor: border,
        },
      },
    }));
  };
  const handleSetBgColor = (color: string) => {
    console.log("background-node: ", color);
    updateNode(id, (node) => ({
      ...node,
      data: {
        ...node.data,
        styles: {
          ...node.data.styles,
          backgroundColor: color,
        },
      },
    }));
  };
  const handleSetBorderColor = (color: string) => {
    updateNode(id, (node) => ({
      ...node,
      data: {
        ...node.data,
        styles: {
          ...node.data.styles,
          borderColor: color,
        },
      },
    }));
  };
  const handlePositionChange = (position: { x: number; y: number }) => {
    updateNode(id, (node) => ({
      ...node,
      position: {
        x: position.x ?? node.position.x,
        y: position.y ?? node.position.y,
      },
    }));
  };
  const handleMeasuredChange = (measured: { w: number; h: number }) => {
    updateNode(id, (node) => ({
      ...node,
      measured: {
        width: measured.w ?? node.measured?.width,
        height: measured.h ?? node.measured?.height,
      },
    }));
  };

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div className="font-thin text-sm text-gray-600 text-[14px]">LABEL</div>
        <input
          value={data.label}
          onChange={(e) =>
            updateNode(id, (node) => ({
              ...node,
              data: {
                ...node.data,
                label: e.target.value,
              },
            }))
          }
          className="w-full p-2 border border-gray-300 rounded-md mt-1"
        />
      </div>
      <Dimension
        measured={measured}
        position={position}
        onPositionChange={handlePositionChange}
        onMeasuredChange={handleMeasuredChange}
      />
      <div>
        <div className="font-thin text-sm text-gray-600 text-[14px]">
          NODE COLOR
        </div>
        <NodeColor
          bgColor={data?.styles?.backgroundColor || "#fbbf24"}
          borderColor={data?.styles?.borderColor || "#000000ff"}
          onChange={handleSetColor}
        />
      </div>
      <BackgroundNode
        color={data?.styles?.backgroundColor || "#fbbf24"}
        onChange={handleSetBgColor}
      />
      <BorderNode
        color={data?.styles?.borderColor || "#000000ff"}
        onChange={handleSetBorderColor}
      />
    </div>
  );
}

export default Properties;
