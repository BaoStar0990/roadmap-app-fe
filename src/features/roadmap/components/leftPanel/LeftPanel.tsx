interface LeftPanelProps {
  selectedEdgeType: string;
  setSelectedEdgeType: (type: string) => void;
  handleAddNode: () => void;
}

function LeftPanel({
  selectedEdgeType,
  setSelectedEdgeType,
  handleAddNode,
}: LeftPanelProps) {
  return (
    <div className="h-full w-full">
      <button onClick={handleAddNode}>Add Node</button>
      <br></br>
      <select
        value={selectedEdgeType}
        onChange={(e) => setSelectedEdgeType(e.target.value)}
      >
        <option value="bezier-edge">Bezier Edge</option>
        <option value="straingt-edge">Straight Edge</option>
      </select>
    </div>
  );
}

export default LeftPanel;
