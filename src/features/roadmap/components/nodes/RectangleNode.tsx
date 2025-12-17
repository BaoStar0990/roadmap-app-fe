import {
  Handle,
  NodeResizer,
  Position,
  useNodes,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import { useState } from "react";
import { FaCheck } from "react-icons/fa6";
import { NodeTrackingEnum } from "../../../../types/dto/roadmap.dto";

export const RectangleNode = (props: NodeProps<Node>) => {
  const { id, data, selected } = props;

  const nodes = useNodes();
  const node = nodes.find((n) => n.id === id);

  const [isHover, setIsHover] = useState(false);

  const measured = node?.measured;
  // Get style from node in store to ensure reactivity
  const style = node?.style;
  const isDone = data?.trackingStatus === NodeTrackingEnum.DONE;
  
  // Extract fontSize with fallback - ensure it's reactive
  const fontSize = style?.fontSize || 14;

  return (
    <div
      style={{
        display: "inline-block",
        backgroundColor: style?.backgroundColor || "#fbbf24",
        borderColor: style?.borderColor || "#000000",
        width: measured?.width || 184,
        height: measured?.height || 44,
      }}
      className={`relative p-2 border-2 h-full w-full rounded-md  text-center .react-flow__node-customNode`}
      onMouseEnter={() => setIsHover(true)}
      onMouseLeave={() => setIsHover(false)}
    >
      {/* nhận kết nối */}
      <Handle
        id="top-in"
        type="target"
        position={Position.Top}
        isConnectable={true}
        className={isHover ? "opacity-100" : "opacity-0"}
      />
      <Handle
        id="top-out"
        type="source"
        position={Position.Top}
        isConnectable={true}
        className={isHover ? "opacity-100" : "opacity-0"}
      />
      <Handle
        id="left-in"
        type="target"
        position={Position.Left}
        isConnectable={true}
        className={isHover ? "opacity-100" : "opacity-0"}
      />
      <Handle
        id="left-out"
        type="source"
        position={Position.Left}
        isConnectable={true}
        className={isHover ? "opacity-100" : "opacity-0"}
      />
      <NodeResizer
        color="#3b82f6"
        isVisible={selected}
        minWidth={100}
        minHeight={30}
        lineStyle={{ borderWidth: 2 }}
        handleStyle={{ 
          width: 8, 
          height: 8, 
          borderRadius: 2,
          backgroundColor: '#3b82f6',
          border: '2px solid white'
        }}
      />
      {/* text */}
      <div
        style={{ fontSize: Number(fontSize) }}
        className="w-full h-full flex items-center justify-center font-bold"
      >
        {data?.label as string}
      </div>

      {/* Tick icon for completed nodes */}
      {isDone && (
        <div className="absolute -top-2 -right-2 w-5 h-5 bg-green-500 rounded-full flex items-center justify-center shadow-md border-2 border-white z-10">
          <FaCheck className="w-2.5 h-2.5 text-white" />
        </div>
      )}

      <Handle
        id="right-in"
        type="target"
        position={Position.Right}
        isConnectable={true}
        className={isHover ? "opacity-100" : "opacity-0"}
      />
      <Handle
        id="right-out"
        type="source"
        position={Position.Right}
        isConnectable={true}
        className={isHover ? "opacity-100" : "opacity-0"}
      />
      <Handle
        id="bottom-out"
        type="target"
        position={Position.Bottom}
        isConnectable={true}
        className={isHover ? "opacity-100" : "opacity-0"}
      />
      {/* Cho phép kết nối */}
      <Handle
        type="source"
        id="bottom-in"
        position={Position.Bottom}
        isConnectable={true}
        className={isHover ? "opacity-100" : "opacity-0"}
      />
    </div>
  );
};

export default RectangleNode;
