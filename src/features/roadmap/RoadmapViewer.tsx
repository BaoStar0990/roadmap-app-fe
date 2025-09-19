import {
  MiniMap,
  ReactFlow,
  type Edge,
  type Node,
  type NodeTypes,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";
import "allotment/dist/style.css";
import { useEffect, useState } from "react";
import { StraightEdge } from "./components/edges/Edges";
import RoundedRectangle from "./components/nodes/RoundedRectangle";
import Content from "./components/right-panel/content/Content";
import { RoadmapService } from "./services/roadmap.service";
import { convertToEdges, convertToTopics } from "./utils/convert-data";

function RoadmapViewer({ roadmapId }: { roadmapId: string }) {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [openContent, setOpenContent] = useState(false);
  const [content, setContent] = useState<string>();
  const [idNode, setIdNode] = useState<string>();

  const handleNodeClick = (_event: React.MouseEvent, node: Node) => {
    setOpenContent(true);
    setContent(node.data?.content as string);
    setIdNode(node.id);
  };

  // định nghĩa các loại custom node, edge
  const nodeTypes: NodeTypes = {
    "rounded-rectangle": RoundedRectangle,
  };
  const edgeTypes = {
    "straingt-edge": StraightEdge,
  };

  useEffect(() => {
    RoadmapService.getAll()
      .then((res) => {
        // console.log(res?.metadata);
        const { roadmaps } = res?.metadata || [];
        const roadmap = roadmaps.find((r) => r.id === roadmapId);
        // console.log(roadmap?.nodes);
        setNodes(convertToTopics(roadmap?.nodes || []));
        setEdges(convertToEdges(roadmap?.edges || []));
      })
      .catch((err) => console.log(err));
  }, []);

  return (
    <>
      <ReactFlow
        nodes={nodes}
        edges={edges}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        onNodeClick={handleNodeClick}
        fitView
        panOnScroll={false}
        zoomOnScroll={false}
      >
        <MiniMap zoomable pannable />
      </ReactFlow>
      {openContent && (
        <div className="fixed top-20 left-20 right-20 bottom-10 z-200">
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
