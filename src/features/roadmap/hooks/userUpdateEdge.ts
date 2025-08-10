import { useStore, type Edge } from "@xyflow/react";
import { convertToEdgeRequest } from "../utils/convert-data";
import socket from "../../../socket/socket";

export function useUpdateEdge() {
  const setEdges = useStore((state) => state.setEdges);
  const edges = useStore((state) => state.edges);

  const updateEdge = (id: string, updater: (edges: Edge) => Edge) => {
    let updateEdge = null;
    const newEdges = edges.map((n) => {
      if (n.id === id) {
        updateEdge = updater(n);
        return updateEdge;
      }
      return n;
    });
    setEdges(newEdges);
    if (updateEdge) {
      const roadmapId = "roadmap-01";
      const edgeReq = convertToEdgeRequest(updateEdge);
      socket.emit("update_edge", { room: roadmapId, edge: edgeReq });
    }
  };

  return updateEdge;
}
