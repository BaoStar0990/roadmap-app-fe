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
  type NodeTypes,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { Allotment } from "allotment";
import "allotment/dist/style.css";
import { useCallback, useState } from "react";
import { StraightEdge } from "./components/edges/Edges";
import LeftPanel from "./components/leftPanel/LeftPanel";
import RoundedRectangle from "./components/nodes/RoundedRectangle";
import RightPanel from "./components/rightPanel";
import type { NodeContent, Topic } from "./types/Node";

const initialNodes: Topic[] = [];
const initialEdges: Edge[] = [];

function Roadmap() {
  const [nodes, setNodes] = useState(initialNodes);
  const [edges, setEdges] = useState(initialEdges);
  const [selectedEdgeType, setSelectedEdgeType] = useState("default");
  const [selectedComponent, setSelectedComponent] = useState<
    Topic | Edge | null
  >(null);
  const [typeComponent, setTypeComponent] = useState<"TOPIC" | "EDGE" | null>(
    null
  );

  // const dispatch = useAppDispatch();
  // const selectedComponent = useAppSelector(
  //   (state) => state.roadmap.editor.selectedComponent
  // );
  // const typeComponent = useAppSelector(
  //   (state) => state.roadmap.editor.typeComponent
  // );

  const handleNodeClick = (_event: React.MouseEvent, node: Topic) => {
    setSelectedComponent({ ...node });
    console.log(node.data.label);
    setTypeComponent("TOPIC");
    // dispatch(setSelectedComponent(node));
    // dispatch(setTypeComponent("TOPIC"));
  };
  const handleEdgeClick = (_event: React.MouseEvent, edge: Edge) => {
    setSelectedComponent({ ...edge });
    setTypeComponent("EDGE");
    // dispatch(setSelectedComponent(edge));
    // dispatch(setTypeComponent("EDGE"));
  };
  const handlePaneClick = () => {
    setSelectedComponent(null);
    setTypeComponent(null);
    // dispatch(setSelectedComponent(null));
    // dispatch(setTypeComponent(null));
  };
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
  const nodeTypes: NodeTypes = {
    "rounded-rectangle": RoundedRectangle,
  };
  const edgeTypes = {
    "straingt-edge": StraightEdge,
  };

  // callback label change
  const onLabelChange = (id: string, newLabel: string) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === id) {
          return {
            ...node,
            data: { ...node.data, label: newLabel },
          };
        }
        return node;
      })
    );
  };

  const onBgColorChange = (id: string, newBgColor: string) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === id) {
          return {
            ...node,
            data: {
              ...node.data,
              styles: { ...node.data.styles, backgroundColor: newBgColor },
            },
          };
        }
        return node;
      })
    );
  };
  const onBorderColorChange = (id: string, newBorderColor: string) => {
    setNodes((nds) =>
      nds.map((node) => {
        if (node.id === id) {
          return {
            ...node,
            data: {
              ...node.data,
              styles: { ...node.data.styles, borderColor: newBorderColor },
            },
          };
        }
        return node;
      })
    );
  };

  // Cho phép drop
  const onDragOver = (event: React.DragEvent) => {
    event.preventDefault();
    event.dataTransfer.dropEffect = "move";
  };

  const onDrop = (event: React.DragEvent) => {
    event.preventDefault();
    const nodeType = event.dataTransfer.getData("application/reactflow");
    console.log("Node type:", nodeType);
    if (!nodeType) return;
    const position = { x: event.clientX - 250, y: event.clientY - 40 };

    const content: NodeContent = {
      data: "Nội dung của node",
      status: "pending",
    };
    const newNode: Topic = {
      id: crypto.randomUUID(),
      position: { x: position.x, y: position.y },
      data: {
        label: "Text",
        onLabelChange: onLabelChange,
        onBgColorChange: onBgColorChange,
        onBorderColorChange: onBorderColorChange,
        content: content,
      },
      type: nodeType,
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
          />
        </Allotment.Pane>
        <Allotment.Pane>
          <Allotment
            key={selectedComponent ? "withRight" : "noRight"}
            defaultSizes={selectedComponent ? [140, 60] : [200]}
          >
            {/* MIDDLE PANE */}
            <Allotment.Pane className="h-full w-full">
              <ReactFlow
                nodes={nodes}
                edges={edges}
                nodeTypes={nodeTypes}
                edgeTypes={edgeTypes}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onConnect={onConnect}
                onDragOver={onDragOver}
                onDrop={onDrop}
                onNodeClick={handleNodeClick}
                onEdgeClick={handleEdgeClick}
                onPaneClick={handlePaneClick}
                className="h-full w-full"
              >
                <Background />
                <Controls />
                <MiniMap nodeStrokeWidth={3} zoomable pannable />
              </ReactFlow>
            </Allotment.Pane>

            {/* RIGHT PANEL */}
            {selectedComponent && (
              <Allotment.Pane>
                <RightPanel
                  key={selectedComponent.id}
                  component={selectedComponent}
                  type={typeComponent}
                />
              </Allotment.Pane>
            )}
          </Allotment>
        </Allotment.Pane>
      </Allotment>
    </div>
  );
}

export default Roadmap;
