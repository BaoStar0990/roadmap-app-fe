import {
  addEdge,
  applyEdgeChanges,
  applyNodeChanges,
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  useReactFlow,
  type Connection,
  type Edge,
  type EdgeChange,
  type Node,
  type NodeChange,
  type NodeTypes,
} from "@xyflow/react";

import "@xyflow/react/dist/style.css";
import "allotment/dist/style.css";
import { useCallback, useEffect, useContext, useRef } from "react";
import {
  ContentNodeTypes,
  CustomeNodeTypes,
} from "../../constants/roadmap-config";
import { createMouse, mouseSender } from "../../socket/mouse-actions";
import socket from "../../socket/socket";
import { useAppDispatch } from "../../store/hooks";
import { setSelectedComponent } from "../../store/slices/roadmap/editorSlice";
import type { NodeData } from "../../types/Node";
import { StraightEdge } from "./components/edges/Edges";
import { GroupNode } from "./components/nodes/LabeledGroupNode";
import LabelNode from "./components/nodes/LabelNode";
import ParagraphNode from "./components/nodes/ParagraphNode";
import RoundedRectangleNode from "./components/nodes/RectangleNode";
import {
  convertEdgeChangesToEdges,
  convertNodeChangesToNodes,
  convertToEdgeRequest,
  convertToNodeRequest,
} from "./utils/convert-data";
import ResourceNode from "./components/nodes/ResourceNode";
import { UndoRedoContext } from "./context/UndoRedoContext";
import { useAutoCapture } from "./hooks/useAutoCapture";
import { useRoadmapSnapshot } from "./context/RoadmapSnapshotContext";

function RoadmapEditor({
  roadmapId,
  nodes,
  edges,
  setNodes,
  setEdges,
}: {
  roadmapId: string;
  nodes: Node[];
  edges: Edge[];
  setNodes: (nodes: Node[]) => void;
  setEdges: (edges: Edge[]) => void;
}) {
  const reactFlow = useReactFlow();
  const undoRedoContext = useContext(UndoRedoContext);
  const takeSnapshot = undoRedoContext?.takeSnapshot;

  const isDirtyRef = useRef(false);

  const dispatch = useAppDispatch();

  const handleNodeClick = (_event: React.MouseEvent, node: Node) => {
    dispatch(setSelectedComponent({ id: node.id, type: "NODE" }));
  };
  const handleEdgeClick = (_event: React.MouseEvent, edge: Edge) => {
    dispatch(setSelectedComponent({ id: edge.id, type: "EDGE" }));
  };
  const handlePaneClick = () => {
    dispatch(setSelectedComponent({ id: null, type: null }));
  };

  // // thêm trình xử lý sự kiện
  const onNodesChange = useCallback(
    (changes: NodeChange[]) => {
      //capture when node change
      isDirtyRef.current = true;

      // Take snapshot before changes for undo/redo
      const hasSignificantChange = changes.some(
        (c) => c.type === "remove" || c.type === "add" || c.type === "position"
      );
      if (hasSignificantChange && takeSnapshot) {
        takeSnapshot();
      }

      const updated = applyNodeChanges(changes, nodes);
      const nodeChanges = convertNodeChangesToNodes(changes, nodes);
      if (updated.length < nodes.length) {
        console.log("Node deleted", nodeChanges);
        nodeChanges.map((n) => {
          const nodeReq = convertToNodeRequest(n);
          const requestData = {
            roadmapId,
            nodeId: nodeReq.nodeId,
          };
          socket.emit("on_delete_node", requestData);
        });
      } else {
        nodeChanges.map((n) => {
          const nodeReq = convertToNodeRequest(n);
          const requestData = {
            roadmapId,
            nodeId: nodeReq.nodeId,
            label: nodeReq.label,
            content: nodeReq.content,
            style: nodeReq.style,
            nodeType: nodeReq.nodeType,
            resources: nodeReq.resources,
          };
          socket.emit("update_node_roadmap", requestData);
        });
      }
      setNodes(updated);
    },
    [nodes, takeSnapshot]
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      // capture when edge change
      isDirtyRef.current = true;

      // Take snapshot before changes for undo/redo
      const hasSignificantChange = changes.some(
        (c) => c.type === "remove" || c.type === "add"
      );
      if (hasSignificantChange && takeSnapshot) {
        takeSnapshot();
      }

      const updated = applyEdgeChanges(changes, edges);
      const edgeChanges = convertEdgeChangesToEdges(changes, edges);
      if (updated.length < edges.length) {
        edgeChanges.map((n) => {
          const edgeReq = convertToEdgeRequest(n);
          const requestData = {
            roadmapId,
            edgeId: edgeReq.edgeId,
          };
          socket.emit("on_delete_edge", requestData);
        });
      } else {
        edgeChanges.map((n) => {
          const edgeReq = convertToEdgeRequest(n);
          const requestData = {
            roadmapId,
            edgeId: edgeReq.edgeId,
            source: edgeReq.source,
            target: edgeReq.target,
            style: edgeReq.style,
          };
          socket.emit("update_edge_roadmap", requestData);
        });
      }

      setEdges(updated);
    },
    [edges, takeSnapshot]
  );

  const onConnect = useCallback(
    (params: Connection) => {
      // Take snapshot before adding edge
      if (takeSnapshot) {
        takeSnapshot();
      }

      const edgeId =
        typeof crypto !== "undefined" && crypto.randomUUID
          ? crypto.randomUUID()
          : `e-${params.source}-${params.target}-${Date.now()}`;

      const paramsWithId = {
        ...params,
        id: edgeId,
      };

      setEdges(addEdge({ ...paramsWithId }, edges));

      const edgeReq = convertToEdgeRequest(paramsWithId as Edge);

      const requestData = {
        roadmapId,
        edgeId: paramsWithId.id,
        source: edgeReq.source,
        target: edgeReq.target,
        style: edgeReq.style,
      };

      socket.emit("update_edge_roadmap", requestData);
    },
    [edges, setEdges, takeSnapshot]
  );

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

    // Take snapshot before adding node
    if (takeSnapshot) {
      takeSnapshot();
    }

    const position = { x: event.clientX - 250, y: event.clientY - 40 };

    const baseData: NodeData = {
      label: `${nodeType}`,
      type: "NO_TOPIC_NODE",
    };

    if (ContentNodeTypes.has(nodeType)) {
      baseData.type = "TOPIC_NODE";
    }

    if (nodeType === CustomeNodeTypes.LABELED_GROUP) {
      const groupId = crypto.randomUUID();

      const groupNode: Node = {
        id: groupId,
        type: CustomeNodeTypes.LABELED_GROUP,
        position,
        data: { label: "Group Node", position: "top-right" },
        width: 380,
        height: 200,
      };

      const child1: Node = {
        id: crypto.randomUUID(),
        position: { x: 50, y: 100 },
        data: { label: "Node" },
        type: CustomeNodeTypes.RECTANGLE_TOPIC,
        parentId: groupId,
        extent: "parent",
      };

      const child2: Node = {
        id: crypto.randomUUID(),
        position: { x: 200, y: 50 },
        data: { label: "Node" },
        type: CustomeNodeTypes.RECTANGLE_TOPIC,
        parentId: groupId,
        extent: "parent",
      };

      setNodes([...nodes, groupNode, child1, child2]);
    } else {
      const newNode: Node = {
        id: crypto.randomUUID(),
        position,
        data: baseData,
        type: nodeType,
      };
      setNodes([...nodes, newNode]);
    }
  };

  // handle mouse move
  useEffect(() => {
    if (!roadmapId) return;
    if (!reactFlow) return;

    const handleMouseMove = ({
      x,
      y,
      userId,
      name,
    }: {
      x: number;
      y: number;
      userId: string;
      name: string;
    }) => {
      const screenPos = reactFlow.flowToScreenPosition({
        x,
        y,
      });
      const container = document.querySelector(".react-flow") as HTMLElement;
      if (!container) return;

      const pointer = document.querySelector(
        `svg[data-socket-id="${userId}"]`
      ) as SVGSVGElement | null;
      if (!pointer) {
        const pointer = createMouse(userId, name);
        container.appendChild(pointer);
      }
      if (!pointer) return;
      // return position anh dimension so voi view port
      const rect = container.getBoundingClientRect();

      pointer.style.left = `${screenPos.x - rect.left}px`;
      pointer.style.top = `${screenPos.y - rect.top}px`;
    };
    const cleanupSender = mouseSender(roadmapId, reactFlow);
    socket.on("updated_move_mouse_roadmap", handleMouseMove);

    return () => {
      cleanupSender?.();
      socket.off("updated_move_mouse_roadmap", handleMouseMove);
    };
  }, [roadmapId, reactFlow]);

  // Connection line style when dragging to create edge
  const connectionLineStyle = {
    stroke: "#6366f1",
    strokeWidth: 2,
    strokeDasharray: "5,5",
  };

  const defaultEdgeOptions = {
    style: {
      stroke: "#64748b",
      strokeWidth: 2,
    },
    type: "smoothstep",
  };

  // capture roadmap
  const { registerViewport } = useRoadmapSnapshot();

  useEffect(() => {
    const el = document.querySelector(
      ".react-flow__viewport"
    ) as HTMLElement | null;

    console.log("register viewport:", el);

    registerViewport(el);

    return () => {
      registerViewport(null);
    };
  }, []);

  useAutoCapture(5000);

  // pause capture khi tab không active
  // useEffect(() => {
  //   const handler = () => {
  //     if (document.hidden) {
  //       clearInterval(intervalRef.current!);
  //     }
  //   };

  //   document.addEventListener("visibilitychange", handler);
  //   return () => document.removeEventListener("visibilitychange", handler);
  // }, []);

  return (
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
      onInit={(instance) => instance}
      connectionLineStyle={connectionLineStyle}
      defaultEdgeOptions={defaultEdgeOptions}
      connectionRadius={30}
      snapToGrid={true}
      snapGrid={[15, 15]}
      fitView
    >
      <Background gap={15} />
      <Controls />
      <MiniMap zoomable pannable />
    </ReactFlow>
  );
}

export default RoadmapEditor;
