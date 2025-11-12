import type { XYPosition } from "@xyflow/react";
import { useState, type CSSProperties } from "react";
import type { NodeData } from "../../../../types/Node";
import Button from "../../../../components/Button/Button";
import Content from "./content/Content";
import NodeProperties from "./Properties/NodeProperties";
import { CustomeNodeTypes } from "../../../../constants/roadmap-config";
import LabelProperties from "./Properties/LabelProperties";
import ParagraphProperties from "./Properties/ParagraphProperties";
import ResourceProperties from "./Properties/ResourceProperties";

interface RightNodePanelProps {
  id: string;
  data: NodeData;
  position: XYPosition;
  measured?: { width?: number; height?: number };
  style: CSSProperties | undefined;
  type: string;
}

function RightNodePanel(props: RightNodePanelProps) {
  const { id, data, type } = props;
  const [openContent, setOpenContent] = useState(false);
  return (
    <div>
      {type === CustomeNodeTypes.RECTANGLE_TOPIC ? (
        <>
          <div className="h-full w-full p-4">
            <NodeProperties {...props} />
            <Button text="Edit content" onClick={() => setOpenContent(true)} />
          </div>
          {openContent && (
            <div className="fixed top-5 left-40 right-40 bottom-5 z-200">
              <Content
                id={id}
                content={data.content}
                setOpenContent={setOpenContent}
                type="edit"
              />
            </div>
          )}
          {openContent && (
            <div
              className="fixed inset-0 bg-black opacity-49 z-199"
              onClick={() => setOpenContent(false)}
            ></div>
          )}
        </>
      ) : type === CustomeNodeTypes.LABEL ? (
        <div className="h-full w-full p-4">
          <LabelProperties {...props} />
        </div>
      ) : type === CustomeNodeTypes.PARAGRAPH ? (
        <div className="h-full w-full p-4">
          <ParagraphProperties {...props} />
        </div>
      ) : type === CustomeNodeTypes.RESOURCE ? (
        <div className="h-full w-full p-4">
          <ResourceProperties {...props} />
        </div>
      ) : null}
    </div>
  );
}

export default RightNodePanel;
