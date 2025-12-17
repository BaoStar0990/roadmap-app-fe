import { FaTrash } from "react-icons/fa";
import { TbArrowNarrowRight } from "react-icons/tb";
import { useReactFlow } from "@xyflow/react";
import { toast } from "react-toastify";
import EdgeProperties from "./Properties/EdgeProperties";

type RightEdgePanelProps = {
  id: string;
};

export default function RightEdgePanel(prop: RightEdgePanelProps) {
  const { setEdges, getEdge, getNode } = useReactFlow();

  const handleDeleteEdge = () => {
    setEdges((edges) => edges.filter((edge) => edge.id !== prop.id));
    toast.success("Edge deleted!");
  };

  const currentEdge = getEdge(prop.id);
  const sourceNode = currentEdge ? getNode(currentEdge.source) : null;
  const targetNode = currentEdge ? getNode(currentEdge.target) : null;

  const sourceLabel = (sourceNode?.data?.label as string) || "Unknown";
  const targetLabel = (targetNode?.data?.label as string) || "Unknown";

  return (
    <div className="h-full w-full overflow-y-auto custom-scrollbar">
      <div className="h-full w-full p-5 flex flex-col">
        <div className="mb-4">
          <h2 className="text-lg font-semibold text-gray-800 mb-1">Edge Properties</h2>
          <p className="text-sm text-gray-500">Customize connection style</p>
        </div>

        {/* Connection Info Card */}
        <div className="mb-4 p-3 bg-gray-50 rounded-xl">
          <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Connection Info</p>
          <div className="flex items-center gap-2 bg-white rounded-lg p-3 border border-gray-100">
            <div className="flex-1 min-w-0">
              <span className="text-[10px] text-gray-400 uppercase tracking-wide">From</span>
              <p className="text-xs font-medium text-gray-700 truncate" title={sourceLabel}>
                {sourceLabel}
              </p>
            </div>
            <TbArrowNarrowRight className="w-5 h-5 text-gray-400 flex-shrink-0" />
            <div className="flex-1 min-w-0">
              <span className="text-[10px] text-gray-400 uppercase tracking-wide">To</span>
              <p className="text-xs font-medium text-gray-700 truncate" title={targetLabel}>
                {targetLabel}
              </p>
            </div>
          </div>
        </div>

        {/* Edge Properties */}
        <EdgeProperties {...prop} />

        {/* Delete Button */}
        <div className="mt-4 pt-4 border-t border-gray-200">
          <button
            onClick={handleDeleteEdge}
            className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-red-500 to-rose-500 text-white text-sm font-medium rounded-xl hover:from-red-600 hover:to-rose-600 transition-all duration-200 shadow-sm"
          >
            <FaTrash className="w-4 h-4" />
            Delete Edge
          </button>
        </div>
      </div>
    </div>
  );
}
