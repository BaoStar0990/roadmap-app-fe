import type { Edge } from "@xyflow/react";
import type { Topic } from "../../types/Node";
import RightNodePanel from "./RightTopicPanel";

interface RightPanelProps {
  type: "TOPIC" | "EDGE" | null;
  component: Topic | Edge | null;
}
function RightPanel(props: RightPanelProps) {
  return (
    <div>
      {props.type === "TOPIC" ? (
        <RightNodePanel {...(props.component as Topic)} />
      ) : props.type === "EDGE" ? (
        <div>EDGE Style</div>
      ) : null}
    </div>
  );
}

export default RightPanel;
