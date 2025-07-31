import { useStore } from "@xyflow/react";
import type { Topic } from "../types/Node";

export function useUpdateNode() {
  const setNodes = useStore((state) => state.setNodes);
  const nodes = useStore((state) => state.nodes);

  const updateNode = (id: string, updater: (node: Topic) => Topic) => {
    const newNodes = nodes.map((n) =>
      n.id === id ? (updater(n as Topic) as Topic) : n
    );
    setNodes(newNodes);
  };

  return updateNode;
}
