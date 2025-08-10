import { useStore } from "@xyflow/react";
import { useEffect } from "react";
import { useParams } from "react-router-dom";
import RoadmapCanvas from "../features/roadmap/RoadmapCanvas";
import {
  convertToEdge,
  convertToTopic,
} from "../features/roadmap/utils/convert-data";
import { createMouse } from "../socket/mouse-actions";
import socket from "../socket/socket";
import { useAppDispatch } from "../store/hooks";
import {
  addPointer,
  removePointerById,
  setPointer,
} from "../store/slices/roadmap/editorSlice";
import type { EdgeResponse, NodeResponse } from "../types/dto/Roadmap.dto";

function EditorRoadmapPage() {
  const { id } = useParams();
  const setNodes = useStore((state) => state.setNodes);
  const nodes = useStore((state) => state.nodes);
  const setEdges = useStore((state) => state.setEdges);
  const edges = useStore((state) => state.edges);
  const dispatch = useAppDispatch();

  useEffect(() => {
    if (!id) return;

    const handlerNode = (res: NodeResponse) => {
      const newNode = convertToTopic(res);
      const newNodes = nodes.map((n) => (n.id === newNode.id ? newNode : n));
      setNodes(newNodes);
    };

    socket.on("update_node", handlerNode);

    return () => {
      socket.off("update_node", handlerNode);
    };
  }, [id, nodes]);

  useEffect(() => {
    if (!id) return;

    const handlerEdge = (res: EdgeResponse) => {
      const newEdge = convertToEdge(res);
      const newEdges = edges.map((n) => (n.id === newEdge.id ? newEdge : n));
      setEdges(newEdges);
    };

    socket.on("update_edge", handlerEdge);

    return () => {
      socket.off("update_edge", handlerEdge);
    };
  }, [id, edges]);

  useEffect(() => {
    if (!id) return;
    const handleJoinRoadmap = (id: string) => {
      const container = document.querySelector(".react-flow") as HTMLElement;
      if (!container) return;
      const pointerSvg = createMouse(id);
      container.appendChild(pointerSvg);

      dispatch(addPointer(id));
    };
    const handleLeaveRoadmap = (id: string) => {
      const pointer = document.querySelector(`svg[data-socket-id="${id}"]`);
      if (pointer) {
        pointer.remove();
        console.log("pointer remove");

        dispatch(removePointerById(id));
      } else console.log("pointer null");
    };
    const handleRoomSockets = ({ sockets }: { sockets: string[] }) => {
      dispatch(setPointer(sockets));
    };

    socket.on("room_sockets", handleRoomSockets);

    socket.on("join_roadmap", handleJoinRoadmap);
    socket.emit("join_roadmap", id);

    socket.on("leave_roadmap", handleLeaveRoadmap);

    return () => {
      socket.emit("leave_roadmap", id);
      dispatch(setPointer([]));
      socket.off("join_roadmap", handleJoinRoadmap);
      socket.off("leave_roadmap", handleLeaveRoadmap);
      socket.off("room_sockets", handleRoomSockets);
    };
  }, [id]);
  return <RoadmapCanvas roadmapId={id || ""} />;
}

export default EditorRoadmapPage;
