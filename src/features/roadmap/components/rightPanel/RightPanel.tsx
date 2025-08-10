import { useStore } from "@xyflow/react";
import RightNodePanel from "./RightNodePanel";
import { useEffect } from "react";
import RightEdgePanel from "./RightEdgePanel";

interface RightPanelProps {
  type: "TOPIC" | "EDGE" | null;
  componentId: string | null;
}
function RightPanel(props: RightPanelProps) {
  const selectedNode = useStore((state) =>
    state.nodes.find((n) => n.id === props.componentId)
  );

  const selectedEdge = useStore((state) =>
    state.edges.find((n) => n.id === props.componentId)
  );

  useEffect(() => {
    console.log("Selected Node change");
  }, [selectedNode]);
  useEffect(() => {
    console.log("Selected Edge change");
  }, [selectedEdge]);
  return (
    <div>
      {props.type === "TOPIC" && selectedNode ? (
        <RightNodePanel
          id={selectedNode.id}
          data={selectedNode.data}
          position={selectedNode.position}
          measured={selectedNode.measured}
          style={selectedNode.style}
        />
      ) : props.type === "EDGE" ? (
        <RightEdgePanel edge={selectedEdge} />
      ) : null}
    </div>
  );
}

export default RightPanel;
