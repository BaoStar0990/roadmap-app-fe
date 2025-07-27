import { useCallback, useState } from "react";
import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  type Connection,
  type Edge,
  type EdgeChange,
  type NodeChange,
} from "@xyflow/react";
import TextUpdaterNode from "./components/nodes/TextUpdaterNode";
import { StraightEdge } from "./components/edges/Edges";
import type { NodeContent, RoadmapNode } from "./types/Node";
import "@xyflow/react/dist/style.css";
import { Allotment } from "allotment";
import "allotment/dist/style.css";
import LeftPanel from "./components/leftPanel/LeftPanel";
import RightPanel from "./components/rightPanel/RightPanel";

const initialNodes: RoadmapNode[] = [];
const initialEdges: Edge[] = [];

function Roadmap() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);
  const [isViewContent, setIsViewContent] = useState(false);
  const [currentContent, setCurrentContent] = useState("");

  const [selectedEdgeType, setSelectedEdgeType] = useState("default");

  // thêm trình xử lý sự kiện
  const onNodesChange = useCallback(
    (changes: NodeChange[]) =>
      setNodes((nodesSnapshot) => applyNodeChanges(changes, nodesSnapshot)),
    []
  );
  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) =>
      setEdges((edgesSnapshot) => applyEdgeChanges(changes, edgesSnapshot)),
    []
  );

  // handle connect event
  const onConnect = useCallback(
    (params: Connection) =>
      setEdges((edgesSnapshot) =>
        addEdge(
          { ...params, animated: false, type: selectedEdgeType },
          edgesSnapshot
        )
      ),
    [selectedEdgeType]
  );

  // định nghĩa các loại custom node, edge
  const nodeTypes = {
    textUpdater: TextUpdaterNode,
  };
  const edgeTypes = {
    "straingt-edge": StraightEdge,
  };

  // callback label change
  const onLabelChange = (id: string, newLabel: string) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === id
          ? {
              ...node,
              data: { ...node.data, label: newLabel, onChange: onLabelChange },
            }
          : node
      )
    );
  };

  // handle ClickNode
  const handleClickNode = (selected: boolean, content: string) => {
    setIsViewContent(selected);
    setCurrentContent(content);
  };

  // handle click add node
  const handleAddNode = () => {
    const content: NodeContent = {
      data: "Nội dung của node",
      status: "pending",
    };
    const newNode: RoadmapNode = {
      id: crypto.randomUUID(),
      position: { x: 500, y: 400 },
      data: {
        label: "Node 3",
        onChange: onLabelChange,
        onClick: handleClickNode,
        content: content,
      },
      type: "textUpdater",
      // style:
    };
    setNodes((prev) => [...prev, newNode]);
  };

  return (
    <div className="h-screen w-full">
      <Allotment defaultSizes={[40, 200]}>
        {/* LEFT PANE */}
        <Allotment.Pane>
          <LeftPanel
            selectedEdgeType={selectedEdgeType}
            setSelectedEdgeType={setSelectedEdgeType}
            handleAddNode={handleAddNode}
          />
        </Allotment.Pane>
        <Allotment.Pane>
          <Allotment
            key={isViewContent ? "withRight" : "noRight"}
            defaultSizes={isViewContent ? [140, 60] : [200]}
          >
            {/* MIDDLE PANE */}
            <Allotment.Pane>
              <ReactFlow
                nodes={nodes}
                edges={edges}
                nodeTypes={nodeTypes}
                edgeTypes={edgeTypes}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                className="h-full w-full"
              >
                <Background />
                <Controls />
                <MiniMap nodeStrokeWidth={3} zoomable pannable />
              </ReactFlow>
            </Allotment.Pane>

            {/* RIGHT PANEL */}
            {isViewContent && (
              <Allotment.Pane>
                <RightPanel currentContent={currentContent} />
              </Allotment.Pane>
            )}
          </Allotment>
        </Allotment.Pane>
      </Allotment>
    </div>
  );
}

export default Roadmap;
