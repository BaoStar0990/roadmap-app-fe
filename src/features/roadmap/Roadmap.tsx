import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  useStore,
  type Connection,
  type Edge,
  type EdgeChange,
  type NodeChange,
  type NodeTypes,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";
import { Allotment } from "allotment";
import "allotment/dist/style.css";
import { useCallback, useEffect, useState } from "react";
import data from "../../../public/data.json";
import { StraightEdge } from "./components/edges/Edges";
import LeftPanel from "./components/leftPanel/LeftPanel";
import RoundedRectangle from "./components/nodes/RoundedRectangle";
import RightPanel from "./components/rightPanel";
import type { Topic } from "./types/Node";
import { convertToEdges, convertToTopics } from "./utils/ConvertData";

function Roadmap() {
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const setNodes = useStore((state) => state.setNodes);
  const setEdges = useStore((state) => state.setEdges);
  const [selectedEdgeType, setSelectedEdgeType] = useState("default");
  const [selectedId, setSelectedId] = useState<string | null>(null);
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

  // lấy dữ liệu từ json
  useEffect(() => {
    setNodes(convertToTopics(data.nodes));
    setEdges(convertToEdges(data.edges));
    console.log(edges)
  }, [data]);

  const handleNodeClick = (_event: React.MouseEvent, node: Topic) => {
    setSelectedId(node.id);
    setTypeComponent("TOPIC");
    // dispatch(setSelectedComponent(node));
    // dispatch(setTypeComponent("TOPIC"));
  };
  const handleEdgeClick = (_event: React.MouseEvent, edge: Edge) => {
    setSelectedId(edge.id);
    setTypeComponent("EDGE");
    // dispatch(setSelectedComponent(edge));
    // dispatch(setTypeComponent("EDGE"));
  };
  const handlePaneClick = () => {
    setSelectedId(null);
    setTypeComponent(null);
    // dispatch(setSelectedComponent(null));
    // dispatch(setTypeComponent(null));
  };
  // thêm trình xử lý sự kiện
  const onNodesChange = useCallback(
    (changes: NodeChange[]) => {
      setNodes(applyNodeChanges(changes, nodes));
    },
    [nodes, setNodes]
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      setEdges(applyEdgeChanges(changes, edges));
    },
    [edges, setEdges]
  );

  const onConnect = useCallback(
    (params: Connection) => {
      setEdges(
        addEdge({ ...params, animated: false, type: selectedEdgeType }, edges)
      );
    },
    [edges, selectedEdgeType, setEdges]
  );

  // định nghĩa các loại custom node, edge
  const nodeTypes: NodeTypes = {
    "rounded-rectangle": RoundedRectangle,
  };
  const edgeTypes = {
    "straingt-edge": StraightEdge,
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

    const newNode: Topic = {
      id: crypto.randomUUID(),
      position: { x: position.x, y: position.y },
      data: {
        label: "Text",
        content: "Nội dung của node",
        status: "pending",
      },
      type: nodeType,
    };
    setNodes([...nodes, newNode]);
  };

  useEffect(() => {
    // console.log("Current nodes:", nodes);
    // console.log("Current edges:", edges);
  }, [nodes]);

  // useEffect(() => {
  //   console.log(selectedId)
  // }, [selectedId]);

  useEffect(() => {
    console.log("Selected id change");
  }, [selectedId]);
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
            key={selectedId ? "withRight" : "noRight"}
            defaultSizes={selectedId ? [140, 60] : [200]}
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
            {selectedId && (
              <Allotment.Pane>
                <RightPanel
                  key={selectedId}
                  componentId={selectedId}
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
