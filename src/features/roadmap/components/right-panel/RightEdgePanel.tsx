import EdgeProperties from "./Properties/EdgeProperties";

type RightEdgePanelProps = {
  id: string;
};

export default function RightEdgePanel(prop: RightEdgePanelProps) {
  return (
    <div className="h-full w-full p-4">
      <div className="flex flex-col gap-4">
        <EdgeProperties {...prop} />
      </div>
    </div>
  );
}
