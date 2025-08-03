import { useStore } from "@xyflow/react";

export function useUpdateEdge() {
    const setEdges = useStore((state) => state.setEdges);
    const edges = useStore((state) => state.edges);

    const updateEdge = (id: string, updater) => {
        const newEdges = edges.map((n) =>
            n.id === id ? (updater(n)) : n
        );
        setEdges(newEdges);
    };

    return updateEdge;
}
