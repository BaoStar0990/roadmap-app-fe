import type { XYPosition } from "@xyflow/react";
import { useEffect, useState, type CSSProperties } from "react";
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
  const [tempLabel, setTempLabel] = useState(data?.label ?? "");
  const [prevLabel, setPreLabel] = useState(data?.label ?? "");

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
      {/* Label Input */}
      <div className="bg-gray-50 rounded-xl p-3">
        <label className="flex items-center gap-2 mb-2">
          <span className="font-medium text-sm text-gray-700">Label</span>
        </label>
        <input
          value={tempLabel}
          onChange={(e) => {
            setTempLabel(e.target.value);
          }}
          onBlur={() => {
            const v = tempLabel.trim();
            if (!v) {
              setTempLabel(prevLabel);
              return;
            }
            updateNode(id, (node) => ({
              ...node,
              data: { ...node.data, label: v },
            }));
          }}
          onFocus={() => {
            setPreLabel(tempLabel);
          }}
          className="w-full px-3 py-2 border border-gray-300 rounded-lg text-sm focus:border-blue-500 focus:ring-1 focus:ring-blue-500 outline-none transition-all"
          placeholder="Enter node label..."
        />
      </div>
      
      {/* Dimension */}
      <Dimension
        measured={measured}
        position={position}
        onPositionChange={handlePositionChange}
        onMeasuredChange={handleMeasuredChange}
      />
      
      {/* Quick Node Colors */}
      <div className="bg-gray-50 rounded-xl p-3">
        <label className="font-medium text-sm text-gray-700 mb-2 block">Quick Colors</label>
        <NodeColor
          bgColor={style?.backgroundColor || "#fbbf24"}
          borderColor={style?.borderColor || "#000000"}
          onChange={handleSetColor}
        />
      </div>
      
      {/* Fill Color */}
      <BackgroundNode
        color={style?.backgroundColor || "#fbbf24"}
        onChange={handleSetBgColor}
      />
      
      {/* Border Color */}
      <BorderNode
        color={style?.borderColor || "#000000"}
        onChange={handleSetBorderColor}
      />
      
      {/* Text Color */}
      <TextColor
        color={style?.color || "#000000"}
        onChange={handleSetTextColor}
      />
      
      {/* Text Size */}
      <TextSize
        textSize={style?.fontSize || 14}
        onTextSizeChange={handleSetTextSize}
      />
    </div>
  );
}

export default NodeProperties;
