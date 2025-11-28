import { FaLink, FaTrash } from "react-icons/fa";
import { HiOutlineAdjustmentsHorizontal } from "react-icons/hi2";
import { useReactFlow } from "@xyflow/react";
import { toast } from "react-toastify";
import EdgeProperties from "./Properties/EdgeProperties";

type RightEdgePanelProps = {
  id: string;
};

export default function RightEdgePanel(prop: RightEdgePanelProps) {
  const { setEdges, getEdge } = useReactFlow();

  const handleDeleteEdge = () => {
    setEdges((edges) => edges.filter((edge) => edge.id !== prop.id));
    toast.success("Edge deleted!");
  };

  const currentEdge = getEdge(prop.id);

  return (
    <div className="h-full w-full overflow-y-auto custom-scrollbar">
      {/* Header */}
      <div className="bg-gradient-to-r from-purple-500 via-indigo-500 to-blue-500 p-4 rounded-t-lg">
        <div className="flex items-center gap-3">
          <div className="bg-white/20 backdrop-blur-sm p-2 rounded-lg">
            <FaLink className="text-white text-lg" />
          </div>
          <div>
            <h2 className="text-white font-semibold text-lg">Edge Properties</h2>
            <p className="text-white/70 text-xs">Customize connection style</p>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="p-4 space-y-4">
        {/* Edge Info Card */}
        <div className="bg-gradient-to-br from-gray-50 to-gray-100 rounded-xl p-4 border border-gray-200 shadow-sm">
          <div className="flex items-center gap-2 mb-3">
            <HiOutlineAdjustmentsHorizontal className="text-indigo-500" />
            <span className="font-medium text-gray-700">Connection Info</span>
          </div>
          <div className="grid grid-cols-2 gap-3">
            <div className="bg-white rounded-lg p-3 border border-gray-100">
              <span className="text-xs text-gray-500 uppercase tracking-wide">Source</span>
              <p className="text-sm font-medium text-gray-700 mt-1 truncate">
                {currentEdge?.source || "N/A"}
              </p>
            </div>
            <div className="bg-white rounded-lg p-3 border border-gray-100">
              <span className="text-xs text-gray-500 uppercase tracking-wide">Target</span>
              <p className="text-sm font-medium text-gray-700 mt-1 truncate">
                {currentEdge?.target || "N/A"}
              </p>
            </div>
          </div>
        </div>

        {/* Edge Properties */}
        <EdgeProperties {...prop} />

        {/* Delete Button */}
        <div className="pt-4 border-t border-gray-200">
          <button
            onClick={handleDeleteEdge}
            className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-red-500 to-rose-500 text-white rounded-xl hover:from-red-600 hover:to-rose-600 transition-all duration-200 shadow-lg shadow-red-500/20 hover:shadow-red-500/40 active:scale-95"
          >
            <FaTrash className="text-sm" />
            <span className="font-medium">Delete Edge</span>
          </button>
        </div>
      </div>
    </div>
  );
}
