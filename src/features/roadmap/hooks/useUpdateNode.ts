import { useStore, type Node } from "@xyflow/react";
import socket from "../../../socket/socket";
import { convertToNodeRequest } from "../utils/convert-data";

export function useUpdateNode() {
  const setNodes = useStore((state) => state.setNodes);
  const nodes = useStore((state) => state.nodes);

  const updateNode = (id: string, updater: (node: Node) => Node) => {
    let updatedNode: Node | null = null;

    const newNodes = nodes.map((n) => {
      if (n.id === id) {
        updatedNode = updater(n);
        return updatedNode;
      }
      return n;
    });

    setNodes(newNodes);

    if (updatedNode) {
      const roadmapId = "roadmap-01";
      const nodeReq = convertToNodeRequest(updatedNode);
      socket.emit("update_node", { room: roadmapId, node: nodeReq });
    }
  };

  return updateNode;
}
