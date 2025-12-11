import {
  Handle,
  NodeResizer,
  Position,
  useStore,
  type Node,
  type NodeProps,
} from "@xyflow/react";
import { useState } from "react";
import type { Resource } from "../../../../types/Node";

export const ResourceNode = (props: NodeProps<Node>) => {
  const { id, data, selected } = props;

  const node = useStore((state) => state.nodes.find((n) => n.id === id));

  const [isHover, setIsHover] = useState(false);

  const measured = node?.measured;
  const style = node?.style;

  return (
    <div
      style={{
        backgroundColor: style?.backgroundColor || "transparent",
        borderColor: style?.borderColor || "#000000ff",
        color: style?.color || "#000000ff",
        display: "inline-block",
        width: measured?.width || 184,
        height: measured?.height || 100,
        textAlign: style?.textAlign || "center",
      }}
      className={`p-2 border-2  rounded-md  text-center .react-flow__node-customNode`}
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

      <div className="w-full h-full font-bold text-center">
        <div className="mb-2">{data?.label as string}</div>
        <div
          style={{ borderColor: style?.borderColor || "#000000ff" }}
          className="border-t  my-2"
        ></div>
        <div className="space-y-1">
          {((data?.resources as Resource[]) || []).map((r, i) => (
            <div key={i}>
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline cursor-pointer text-blue-600 hover:text-blue-800"
                onClick={(e) => e.stopPropagation()}
              >
                {r.title}
              </a>
            </div>
          ))}
        </div>
      </div>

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

export default ResourceNode;
