import {
  MiniMap,
  ReactFlow,
  type Edge,
  type Node,
  type NodeTypes,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";
import "allotment/dist/style.css";
import { useState } from "react";
import { StraightEdge } from "./components/edges/Edges";
import Content from "./components/right-panel/content/Content";
import { CustomeNodeTypes } from "../../constants/roadmap-config";
import LabelNode from "./components/nodes/LabelNode";
import ParagraphNode from "./components/nodes/ParagraphNode";
import { GroupNode } from "./components/nodes/LabeledGroupNode";
import RoundedRectangleNode from "./components/nodes/RectangleNode";
import ResourceNode from "./components/nodes/ResourceNode";

function RoadmapViewer({ nodes, edges }: { nodes: Node[]; edges: Edge[] }) {
  const [openContent, setOpenContent] = useState(false);
  const [content, setContent] = useState<string>();
  const [idNode, setIdNode] = useState<string>();

  const handleNodeClick = (_event: React.MouseEvent, node: Node) => {
    if (node.data?.type === "TOPIC_NODE") {
      setOpenContent(true);
      setContent(node.data?.content as string);
      setIdNode(node.id);
    }
  };

  // định nghĩa các loại custom node, edge
  const nodeTypes: NodeTypes = {
    [CustomeNodeTypes.RECTANGLE_TOPIC]: RoundedRectangleNode,
    [CustomeNodeTypes.LABEL]: LabelNode,
    [CustomeNodeTypes.PARAGRAPH]: ParagraphNode,
    [CustomeNodeTypes.LABELED_GROUP]: GroupNode,
    [CustomeNodeTypes.RESOURCE]: ResourceNode,
  };
  const edgeTypes = {
    "straight-edge": StraightEdge,
  };

  return (
    <>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodeClick={handleNodeClick}
        fitView
        zoomOnScroll={false}
        panOnScroll={false}
        preventScrolling={false} // Cho phép cuộn trang web
        nodesDraggable={false}
        nodesConnectable={false}
      >
        <MiniMap zoomable pannable />
      </ReactFlow>
      {openContent && (
        <div className="fixed top-5 left-40 right-40 bottom-5 z-200">
          <Content
            id={idNode || ""}
            content={content}
            setOpenContent={setOpenContent}
            type="view"
          />
        </div>
      )}
      {openContent && (
        <div
          className="fixed inset-0 bg-black opacity-49 z-199"
          onClick={() => setOpenContent(false)}
        ></div>
      )}
    </>
  );
}

export default RoadmapViewer;
