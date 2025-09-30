import type { XYPosition } from "@xyflow/react";
import { useEffect, type CSSProperties } from "react";
import type { NodeData } from "../../../../../types/Node";
import { useUpdateNode } from "../../../hooks/useUpdateNode";
import Dimension from "./Dimension";

interface PropertiesProps {
  id: string;
  data: NodeData;
  position: XYPosition;
  measured?: { width?: number; height?: number };
  style: CSSProperties | undefined;
}

function ParagraphProperties({
  id,
  data,
  position,
  measured,
}: PropertiesProps) {
  const updateNode = useUpdateNode();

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
    </div>
  );
}

export default ParagraphProperties;
