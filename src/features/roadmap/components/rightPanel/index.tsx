import { useStore } from "@xyflow/react";
import RightNodePanel from "./RightNodePanel";
import { useEffect } from "react";

interface RightPanelProps {
  type: "TOPIC" | "EDGE" | null;
  componentId: string | null;
}
function RightPanel(props: RightPanelProps) {
  const selectedNode = useStore((state) =>
    state.nodes.find((n) => n.id === props.componentId)
  );
  useEffect(() => {
    console.log("Selected Node change");
  }, [selectedNode]);
  return (
    <div>
      {props.type === "TOPIC" && selectedNode ? (
        <RightNodePanel
          id={selectedNode.id}
          data={selectedNode.data}
          position={selectedNode.position}
          measured={selectedNode.measured}
        />
      ) : props.type === "EDGE" ? (
        <div>EDGE Style</div>
      ) : null}
    </div>
  );
}

export default RightPanel;
