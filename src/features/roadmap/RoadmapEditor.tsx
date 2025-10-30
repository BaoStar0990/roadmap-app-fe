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
import { useCallback, useEffect } from "react";
import {
  ContentNodeTypes,
  CustomeNodeTypes,
} from "../../constants/roadmap-config";
import { createMouse, mouseSender } from "../../socket/mouse-actions";
import socket from "../../socket/socket";
import { useAppDispatch } from "../../store/hooks";
import { setSelectedComponent } from "../../store/slices/roadmap/editorSlice";
import { StraightEdge } from "./components/edges/Edges";
import LabelNode from "./components/nodes/LabelNode";
import RoundedRectangleNode from "./components/nodes/RectangleNode";
import ParagraphNode from "./components/nodes/ParagraphNode";
import {
  convertEdgeChangesToEdges,
  convertNodeChangesToNodes,
  convertToEdgeRequest,
  convertToNodeRequest,
} from "./utils/convert-data";
import type { NodeData } from "../../types/Node";
import { GroupNode } from "./components/nodes/LabeledGroupNode";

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
      const updated = applyNodeChanges(changes, nodes);
      const nodeChanges = convertNodeChangesToNodes(changes, nodes);
      nodeChanges.map((n) => {
        console.log(n);
        socket.emit("update_node", {
          room: roadmapId,
          node: convertToNodeRequest(n),
        });
      });
      setNodes(updated);
    },
    [nodes]
  );

  const onEdgesChange = useCallback(
    (changes: EdgeChange[]) => {
      const updated = applyEdgeChanges(changes, edges);
      const edgeChanges = convertEdgeChangesToEdges(changes, edges);
      edgeChanges.map((n) => {
        socket.emit("update_edge", {
          room: roadmapId,
          edge: convertToEdgeRequest(n),
        });
      });
      setEdges(updated);
    },
    [edges]
  );

  const onConnect = useCallback(
    (params: Connection) => {
      setEdges(addEdge({ ...params }, edges));
    },
    [edges, setEdges]
  );

  // định nghĩa các loại custom node, edge
  const nodeTypes: NodeTypes = {
    [CustomeNodeTypes.RECTANGLE_TOPIC]: RoundedRectangleNode,
    [CustomeNodeTypes.LABEL]: LabelNode,
    [CustomeNodeTypes.PARAGRAPH]: ParagraphNode,
    [CustomeNodeTypes.LABELED_GROUP]: GroupNode,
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

  // handle mouse move
  useEffect(() => {
    if (!roadmapId) return;
    if (!reactFlow) return;

    const handleMouseMove = ({
      x,
      y,
      id,
    }: {
      x: number;
      y: number;
      id: string;
    }) => {
      const screenPos = reactFlow.flowToScreenPosition({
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
    const cleanupSender = mouseSender(roadmapId, reactFlow);
    socket.on("mouse_move", handleMouseMove);

    return () => {
      cleanupSender?.();
      socket.off("mouse_move", handleMouseMove);
    };
  }, [roadmapId, reactFlow]);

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
      fitView
    >
      <Background />
      <Controls />
      <MiniMap zoomable pannable />
    </ReactFlow>
  );
}

export default RoadmapEditor;
