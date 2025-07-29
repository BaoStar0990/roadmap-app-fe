import { Handle, Position, type NodeProps } from "@xyflow/react";
import { useEffect, useState } from "react";
import type { Topic } from "../../types/Node";

export const RoundedRectangle = (props: NodeProps<Topic>) => {
  const { id, data } = props;

  const [isHover, setIsHover] = useState(false);
  const [editing, setEditing] = useState(false);
  const [text, setText] = useState(data.label);
  const [bgColor, setBgColor] = useState("bg-amber-400");
  const [borderColor, setBorderColor] = useState("border-black");

  const handleDoubleClick = () => {
    setEditing(true);
  };

  const handleBlur = () => {
    setEditing(false);
    data.onLabelChange?.(id, text || ""); // callback về cha để cập nhật label
  };

  useEffect(() => {
    setText(data?.label);
  }, [data?.label]);

  useEffect(() => {
    setBgColor(data?.styles?.backgroundColor || "#fbbf24");
  }, [data?.styles?.backgroundColor]);

  useEffect(() => {
    setBorderColor(data?.styles?.borderColor || "black");
  }, [data?.styles?.borderColor]);

  return (
    <div
      style={{ backgroundColor: bgColor, borderColor: borderColor }}
      className={`p-2 border-3  rounded-md bg-red pl-15 pr-15 text-center`}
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
          value={text}
          onChange={(e) => setText(e.target.value)}
          onBlur={handleBlur}
          className="nodrag focus:outline-none"
        />
      ) : (
        <div>{text}</div>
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
