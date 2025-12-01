import { useStore, type Edge } from "@xyflow/react";
import RightNodePanel from "./RightNodePanel";
import { useEffect } from "react";
import RightEdgePanel from "./RightEdgePanel";
import { useAppSelector } from "../../../../store/hooks";

function RightPanel() {
  const componentId = useAppSelector(
    (state) => state.roadmap.editor.selectedComponent.id
  );
  const componentType = useAppSelector(
    (state) => state.roadmap.editor.selectedComponent.type
  );
  const selectedNode = useStore((state) =>
    state.nodes.find((n) => n.id === componentId)
  );

  const selectedEdge = useStore<Edge | undefined>((state) =>
    state.edges.find((n) => n.id === componentId)
  );

  useEffect(() => {
    console.log("Selected Node change");
  }, [selectedNode]);
  useEffect(() => {
    console.log("Selected Edge change");
  }, [selectedEdge]);
  return (
    <div className="h-full overflow-y-auto bg-white">
      {componentType === "NODE" && selectedNode ? (
        <RightNodePanel
          id={selectedNode.id}
          data={selectedNode.data}
          position={selectedNode.position}
          measured={selectedNode.measured}
          style={selectedNode.style}
          type={selectedNode.type ?? "default"}
        />
      ) : componentType === "EDGE" && selectedEdge ? (
        <RightEdgePanel id={selectedEdge.id} />
      ) : null}
    </div>
  );
}

export default RightPanel;
