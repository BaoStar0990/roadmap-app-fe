import { useState, useEffect } from "react";
import { Handle, Position } from "@xyflow/react";
import type { NodeProps } from "@xyflow/react";
import type { RoadmapNode } from "../../types/Node";

export const TextUpdaterNode = (props: NodeProps<RoadmapNode>) => {
  const { id, data, selected } = props;

  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(data.label);

  const handleDoubleClick = () => {
    setEditing(true);
  };

  const handleBlur = () => {
    setEditing(false);
    data.onChange?.(id, text || ""); // callback về cha để cập nhật label
  };
  useEffect(() => {
    if (data?.onClick) {
      data.onClick(selected || false, data?.content?.data + " " + data?.label);
    }
  }, [selected]);

  return (
    <div
      className="p-2 border border-black rounded-md bg-red"
      onDoubleClick={handleDoubleClick}
    >
      {/* nhận kết nối */}
      <Handle
        id="top-in"
        type="target"
        position={Position.Top}
        isConnectable={true}
      />
      <Handle
        id="top-out"
        type="source"
        position={Position.Top}
        isConnectable={true}
      />
      {editing ? (
        <input
          autoFocus
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={handleBlur}
          className="nodrag"
        />
      ) : (
        <div>{text}</div>
      )}

      <Handle
        id="bottom-out"
        type="target"
        position={Position.Bottom}
        isConnectable={true}
      />
      {/* Cho phép kết nối */}
      <Handle
        type="source"
        id="bottom-in"
        position={Position.Bottom}
        isConnectable={true}
      />
    </div>
  );
};

export default TextUpdaterNode;
