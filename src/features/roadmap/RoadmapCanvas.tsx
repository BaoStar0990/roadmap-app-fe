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
  type Node,
  type NodeChange,
  type NodeTypes,
  type ReactFlowInstance,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";
import { Allotment } from "allotment";
import "allotment/dist/style.css";
import { useCallback, useEffect, useState } from "react";
import { createMouse, mouseSender } from "../../socket/mouse-actions";
import socket from "../../socket/socket";
import { StraightEdge } from "./components/edges/Edges";
import LeftPanel from "./components/LeftPanel/LeftPanel";
import RoundedRectangle from "./components/nodes/RoundedRectangle";
import RightPanel from "./components/RightPanel/RightPanel";
import { RoadmapService } from "./services/roadmap.service";
import {
  convertEdgeChangesToEdges,
  convertNodeChangesToNodes,
  convertToEdgeRequest,
  convertToEdges,
  convertToNodeRequest,
  convertToTopics,
} from "./utils/convert-data";

function RoadmapCanvas({ roadmapId }: { roadmapId: string }) {
  const [reactFlowInstance, setReactFlowInstance] =
    useState<ReactFlowInstance | null>(null);
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const setNodes = useStore((state) => state.setNodes);
  const setEdges = useStore((state) => state.setEdges);
  const [selectedEdgeType, setSelectedEdgeType] = useState("default");
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [typeComponent, setTypeComponent] = useState<"TOPIC" | "EDGE" | null>(
    null
  );

  const handleNodeClick = (_event: React.MouseEvent, node: Node) => {
    setSelectedId(node.id);
    setTypeComponent("TOPIC");
  };
  const handleEdgeClick = (_event: React.MouseEvent, edge: Edge) => {
    setSelectedId(edge.id);
    setTypeComponent("EDGE");
  };
  const handlePaneClick = () => {
    setSelectedId(null);
    setTypeComponent(null);
  };
  // thêm trình xử lý sự kiện
  const onNodesChange = useCallback(
    (changes: NodeChange[]) => {
      setNodes(applyNodeChanges(changes, nodes));
      const nodeChanges = convertNodeChangesToNodes(changes, nodes);
      nodeChanges.map((n) => {
        console.log(n);
        socket.emit("update_node", {
          room: roadmapId,
          node: convertToNodeRequest(n),
        });
      });
    },
    [nodes, setNodes]
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      setEdges(applyEdgeChanges(changes, edges));
      const edgeChanges = convertEdgeChangesToEdges(changes, edges);
      edgeChanges.map((n) => {
        socket.emit("update_edge", {
          room: roadmapId,
          edge: convertToEdgeRequest(n),
        });
      });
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

    const newNode: Node = {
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

  // useEffect(() => {
  //   console.log("Current nodes:", nodes);
  //   console.log("Current edges:", edges);
  // }, [nodes, edges]);

  // useEffect(() => {
  //   console.log(selectedId)
  // }, [selectedId]);

  // useEffect(() => {
  //   console.log("Selected id change");
  // }, [selectedId]);

  useEffect(() => {
    RoadmapService.getAll()
      .then((res) => {
        // console.log(res?.metadata);
        const { roadmaps } = res?.metadata || [];
        const roadmap = roadmaps.find((r) => r.id === "roadmap-01");
        // console.log(roadmap?.nodes);
        setNodes(convertToTopics(roadmap?.nodes || []));
        setEdges(convertToEdges(roadmap?.edges || []));
      })
      .catch((err) => console.log(err));
  }, []);

  useEffect(() => {
    if (!roadmapId) return;
    if (!reactFlowInstance) return;

    const handleMouseMove = ({
      x,
      y,
      id,
    }: {
      x: number;
      y: number;
      id: string;
    }) => {
      const screenPos = reactFlowInstance.flowToScreenPosition({
        x,
        y,
      });

      const container = document.querySelector(".react-flow") as HTMLElement;
      if (!container) return;

      const pointer = document.querySelector(
        `svg[data-socket-id="${id}"]`
      ) as SVGSVGElement | null;
      if (!pointer) {
        const pointer = createMouse(id);
        container.appendChild(pointer);
      }
      if (!pointer) return;
      // return position anh dimension so voi view port
      const rect = container.getBoundingClientRect();

      pointer.style.left = `${screenPos.x - rect.left}px`;
      pointer.style.top = `${screenPos.y - rect.top}px`;
    };
    const cleanupSender = mouseSender(roadmapId, reactFlowInstance);
    socket.on("mouse_move", handleMouseMove);

    return () => {
      cleanupSender?.();
      socket.off("mouse_move", handleMouseMove);
    };
  }, [roadmapId, reactFlowInstance]);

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
            defaultSizes={selectedId ? [125, 75] : [200]}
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
                onInit={(instance) => {
                  setReactFlowInstance(instance);
                }}
                className="h-full w-full relative"
              >
                <Background />
                <Controls />
                <MiniMap zoomable pannable />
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

export default RoadmapCanvas;
