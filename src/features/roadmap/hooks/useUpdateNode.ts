import { useReactFlow, type Node } from "@xyflow/react";
import socket from "../../../socket/socket";
import { convertToNodeRequest } from "../utils/convert-data";

export function useUpdateNode() {
  const reactFlow = useReactFlow();

  const nodes = reactFlow.getNodes();

  const updateNode = (id: string, updater: (node: Node) => Node) => {
    let updatedNode: Node | null = null;

    const newNodes = nodes.map((n) => {
      if (n.id === id) {
        updatedNode = updater(n);
        return updatedNode;
      }
      return n;
    });

    reactFlow.setNodes(newNodes);

    if (updatedNode) {
      const roadmapId = "roadmap-01";
      const nodeReq = convertToNodeRequest(updatedNode);
      socket.emit("update_node", { room: roadmapId, node: nodeReq });
    }
  };

  return updateNode;
}
