import { useReactFlow, type Edge } from "@xyflow/react";
import { convertToEdgeRequest } from "../utils/convert-data";
import socket from "../../../socket/socket";
import { useAppSelector } from "../../../store/hooks";

export function useUpdateEdge() {
  const reactFlow = useReactFlow();
  const roadmapId = useAppSelector((state) => state.roadmap.editor.roadmapId);
  const edges = reactFlow.getEdges();

  const updateEdge = (id: string, updater: (edges: Edge) => Edge) => {
    let updateEdge = null;
    const newEdges = edges.map((n) => {
      if (n.id === id) {
        updateEdge = updater(n);
        return updateEdge;
      }
      return n;
    });
    reactFlow.setEdges(newEdges);
    if (updateEdge) {
      if (!roadmapId) return;
      const edgeReq = convertToEdgeRequest(updateEdge);
      const requestData = {
        roadmapId,
        edgeId: edgeReq.edgeId,
        source: edgeReq.source,
        target: edgeReq.target,
        style: edgeReq.style,
      };
      socket.emit("update_edge_roadmap", requestData);
    }
  };

  return updateEdge;
}
