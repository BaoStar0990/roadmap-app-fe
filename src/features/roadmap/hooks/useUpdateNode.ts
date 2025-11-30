import { useReactFlow, type Node } from '@xyflow/react';
import socket from '../../../socket/socket';
import { convertToNodeRequest } from '../utils/convert-data';
import { useAppSelector } from '../../../store/hooks';

export function useUpdateNode() {
  const reactFlow = useReactFlow();
  const roadmapId = useAppSelector((state) => state.roadmap.editor.roadmapId);

  const updateNode = (id: string, updater: (node: Node) => Node) => {
    // Get fresh nodes at call time to avoid stale closure
    const nodes = reactFlow.getNodes();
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
      if (!roadmapId) return;
      const nodeReq = convertToNodeRequest(updatedNode);
      const requestData = {
        roadmapId,
        nodeId: nodeReq.nodeId,
        label: nodeReq.label,
        content: nodeReq.content,
        style: nodeReq.style,
        nodeType: nodeReq.nodeType,
        resources: nodeReq.resources,
        trackingStatus: nodeReq.trackingStatus,
      };
      console.log('Socket emit update_node_roadmap:', requestData);
      socket.emit('update_node_roadmap', requestData);
    }
  };

  return updateNode;
}
