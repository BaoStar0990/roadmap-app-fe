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
import { useAppDispatch } from "../../store/hooks";
import { setSelectedComponent } from "../../store/slices/roadmap/editorSlice";
import { StraightEdge } from "./components/edges/Edges";
import RoundedRectangle from "./components/nodes/RoundedRectangle";
import { RoadmapService } from "./services/roadmap.service";
import { convertToEdges, convertToTopics } from "./utils/convert-data";

function RoadmapViewer({ roadmapId }: { roadmapId: string }) {
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);

  const dispatch = useAppDispatch();

  const handleNodeClick = (_event: React.MouseEvent, node: Node) => {
    dispatch(setSelectedComponent({ id: node.id, type: "NODE" }));
  };

  const handlePaneClick = () => {
    dispatch(setSelectedComponent({ id: null, type: null }));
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
    <ReactFlow
      nodes={nodes}
      edges={edges}
      nodeTypes={nodeTypes}
      edgeTypes={edgeTypes}
      onNodeClick={handleNodeClick}
      onPaneClick={handlePaneClick}
      fitView
      panOnScroll={false}
      zoomOnScroll={false}
    >
      <MiniMap zoomable pannable />
    </ReactFlow>
  );
}

export default RoadmapViewer;
