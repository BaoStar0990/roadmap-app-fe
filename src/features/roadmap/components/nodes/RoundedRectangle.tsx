import {
  Handle,
  NodeResizer,
  Position,
  useStore,
  type NodeProps,
} from "@xyflow/react";
import { useState } from "react";
import type { Topic } from "../../types/Node";
import { useUpdateNode } from "../../hooks/useUpdateNode";

export const RoundedRectangle = (props: NodeProps<Topic>) => {
  const { id, data, selected } = props;

  const updateNode = useUpdateNode();

  const [isHover, setIsHover] = useState(false);
  const [editing, setEditing] = useState(false);

  const measured = useStore(
    (state) => state.nodes.find((n) => n.id === id)?.measured
  );

  const handleDoubleClick = () => {
    setEditing(true);
  };

  const handleTextChange = (text: string) => {
    // setEditing(false);
    updateNode(id, (node) => ({
      ...node,
      data: { ...node.data, label: text },
    }));
  };

  return (
    <div
      style={{
        backgroundColor: data?.styles?.backgroundColor || "#fbbf24",
        borderColor: data?.styles?.borderColor || "#000000ff",
        width: measured?.width,
        height: measured?.height,
      }}
      className={`p-2 border-3  rounded-md bg-red text-center `}
      onDoubleClick={handleDoubleClick}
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
        color="#ffffffff"
        isVisible={selected}
        minWidth={100}
        minHeight={30}
      />
      {editing ? (
        <input
          autoFocus
          value={data.label}
          onChange={(e) => handleTextChange(e.target.value)}
          className="nodrag focus:outline-none"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center">
          {data.label}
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

export default RoundedRectangle;
