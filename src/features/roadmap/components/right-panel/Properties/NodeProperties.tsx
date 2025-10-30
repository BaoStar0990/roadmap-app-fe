import type { XYPosition } from "@xyflow/react";
import { useEffect, type CSSProperties } from "react";
import type { NodeData } from "../../../../../types/Node";
import { useUpdateNode } from "../../../hooks/useUpdateNode";
import BackgroundNode from "./BackgroundNode";
import BorderNode from "./BorderNode";
import Dimension from "./Dimension";
import NodeColor from "./NodeColor";
import TextSize from "./TextSize";
import TextColor from "./components/TextColor";

interface PropertiesProps {
  id: string;
  data: NodeData;
  position: XYPosition;
  measured?: { width?: number; height?: number };
  style: CSSProperties | undefined;
}

function NodeProperties({
  id,
  data,
  position,
  measured,
  style,
}: PropertiesProps) {
  const updateNode = useUpdateNode();

  const handleSetColor = (bg: string, border: string) => {
    updateNode(id, (node) => ({
      ...node,
      style: {
        ...node.style,
        backgroundColor: bg,
        borderColor: border,
      },
    }));
  };
  const handleSetBgColor = (color: string) => {
    console.log("background-node: ", color);
    updateNode(id, (node) => ({
      ...node,
      style: {
        ...node.style,
        backgroundColor: color,
      },
    }));
  };
  const handleSetBorderColor = (color: string) => {
    updateNode(id, (node) => ({
      ...node,
      style: {
        ...node.style,
        borderColor: color,
      },
    }));
  };
  const handleSetTextColor = (color: string) => {
    updateNode(id, (node) => ({
      ...node,
      style: {
        ...node.style,
        color: color,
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
  const handleSetTextSize = (size: string | number) => {
    updateNode(id, (node) => ({
      ...node,
      style: {
        ...node.style,
        fontSize: size,
      },
    }));
  };
  useEffect(() => {}, [updateNode]);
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
          bgColor={style?.backgroundColor || "#fbbf24"}
          borderColor={style?.borderColor || "#000000"}
          onChange={handleSetColor}
        />
      </div>
      <BackgroundNode
        color={style?.backgroundColor || "#fbbf24"}
        onChange={handleSetBgColor}
      />
      <BorderNode
        color={style?.borderColor || "#000000"}
        onChange={handleSetBorderColor}
      />
      <TextColor
        color={style?.color || "#000000ff"}
        onChange={handleSetTextColor}
      />
      <TextSize
        textSize={style?.fontSize || 14}
        onTextSizeChange={handleSetTextSize}
      />
    </div>
  );
}

export default NodeProperties;
