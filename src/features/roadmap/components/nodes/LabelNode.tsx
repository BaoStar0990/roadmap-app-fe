import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";
import { useState } from "react";
import { useUpdateNode } from "../../hooks/useUpdateNode";

export const LabelNode = (props: NodeProps<Node>) => {
  const { id, data } = props;

  const updateNode = useUpdateNode();

  const [isHover, setIsHover] = useState(false);
  const [editing, setEditing] = useState(false);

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
        display: "inline-block",
        minWidth: 50,
        minHeight: 24,
        background: "transparent",
      }}
      className={`py-2 px-6 text-center .react-flow__node-customNode`}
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
      {editing ? (
        <input
          autoFocus
          value={data?.label as string}
          onChange={(e) => handleTextChange(e.target.value)}
          className="nodrag focus:outline-none"
        />
      ) : (
        <div className="w-full h-full flex items-center justify-center font-bold">
          {data?.label as string}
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

export default LabelNode;
