import { useCallback, useMemo, useState } from "react";
import {
  ReactFlow,
  Background,
  Controls,
  MiniMap,
  type Node,
  type Edge,
  useNodesState,
  useEdgesState,
  MarkerType,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";
import { IoCloseSharp, IoCheckmarkCircle, IoBookOutline, IoLinkOutline } from "react-icons/io5";
import { FaRobot, FaSave, FaEye } from "react-icons/fa";
import { HiOutlineSparkles } from "react-icons/hi2";
import type { AIGeneratedRoadmapResponse, AINodeResponse } from "../../types/dto/ai.dto";

interface AIRoadmapPreviewProps {
  roadmap: AIGeneratedRoadmapResponse;
  onClose: () => void;
  onSave: (roadmap: AIGeneratedRoadmapResponse) => void;
}

// Custom node component for AI generated roadmap
function AIPreviewNode({ data }: { data: AINodeResponse & { selected?: boolean } }) {
  return (
    <div
      className={`
        px-4 py-3 rounded-xl border-2 shadow-lg bg-white min-w-[180px] max-w-[220px]
        transition-all duration-200 hover:shadow-xl cursor-pointer
        ${data.selected ? "border-blue-500 ring-2 ring-blue-200" : "border-amber-400"}
      `}
      style={{
        backgroundColor: "#fef3c7",
        borderColor: "#f59e0b",
      }}
    >
      <div className="font-semibold text-sm text-gray-800 text-center truncate">
        {data.label}
      </div>
    </div>
  );
}

const nodeTypes = {
  aiPreviewNode: AIPreviewNode,
};

function AIRoadmapPreview({ roadmap, onClose, onSave }: AIRoadmapPreviewProps) {
  const [selectedNode, setSelectedNode] = useState<AINodeResponse | null>(null);

  // Convert AI response to ReactFlow nodes
  const initialNodes: Node[] = useMemo(() => {
    return roadmap.nodes.map((node) => ({
      id: node.nodeId,
      type: "aiPreviewNode",
      position: node.position,
      data: { ...node, selected: selectedNode?.nodeId === node.nodeId },
    }));
  }, [roadmap.nodes, selectedNode]);

  // Convert AI response to ReactFlow edges
  const initialEdges: Edge[] = useMemo(() => {
    return roadmap.edges.map((edge) => ({
      id: edge.edgeId,
      source: edge.source,
      target: edge.target,
      type: "smoothstep",
      animated: true,
      style: { stroke: "#f59e0b", strokeWidth: 2 },
      markerEnd: {
        type: MarkerType.ArrowClosed,
        color: "#f59e0b",
      },
    }));
  }, [roadmap.edges]);

  const [nodes, , onNodesChange] = useNodesState(initialNodes);
  const [edges, , onEdgesChange] = useEdgesState(initialEdges);

  const onNodeClick = useCallback(
    (_: React.MouseEvent, node: Node) => {
      const aiNode = roadmap.nodes.find((n) => n.nodeId === node.id);
      setSelectedNode(aiNode || null);
    },
    [roadmap.nodes]
  );

  const onPaneClick = useCallback(() => {
    setSelectedNode(null);
  }, []);

  return (
    <div className="fixed inset-0 z-[200] bg-gray-100">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-10 bg-white border-b border-gray-200 shadow-sm">
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center">
              <FaRobot className="w-6 h-6 text-white" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-xl font-bold text-gray-800">{roadmap.name}</h1>
                <span className="px-2 py-0.5 text-xs bg-purple-100 text-purple-700 rounded-full flex items-center gap-1">
                  <HiOutlineSparkles className="w-3 h-3" />
                  AI Generated
                </span>
              </div>
              <p className="text-sm text-gray-500">{roadmap.description}</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <div className="flex items-center gap-2 px-4 py-2 bg-gray-100 rounded-xl text-sm text-gray-600">
              <FaEye className="w-4 h-4" />
              <span>{roadmap.nodes.length} nodes</span>
              <span className="text-gray-400">•</span>
              <span>{roadmap.edges.length} connections</span>
            </div>
            <button
              onClick={() => onSave(roadmap)}
              className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-xl font-semibold hover:from-green-600 hover:to-emerald-600 transition-all shadow-lg shadow-green-500/25"
            >
              <FaSave className="w-4 h-4" />
              Lưu Roadmap
            </button>
            <button
              onClick={onClose}
              className="w-10 h-10 rounded-xl bg-gray-100 hover:bg-gray-200 flex items-center justify-center transition-colors"
            >
              <IoCloseSharp className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>

      {/* ReactFlow Canvas */}
      <div className="pt-[88px] h-full">
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onNodesChange={onNodesChange}
          onEdgesChange={onEdgesChange}
          onNodeClick={onNodeClick}
          onPaneClick={onPaneClick}
          nodeTypes={nodeTypes}
          fitView
          fitViewOptions={{ padding: 0.2 }}
          minZoom={0.3}
          maxZoom={1.5}
        >
          <Background color="#e5e7eb" gap={20} />
          <Controls className="bg-white rounded-xl shadow-lg border border-gray-200" />
          <MiniMap
            nodeColor="#fbbf24"
            maskColor="rgba(0, 0, 0, 0.1)"
            className="bg-white rounded-xl shadow-lg border border-gray-200"
          />
        </ReactFlow>
      </div>

      {/* Node Detail Panel */}
      {selectedNode && (
        <div className="absolute top-[100px] right-4 w-[360px] bg-white rounded-2xl shadow-2xl border border-gray-200 overflow-hidden z-20">
          {/* Panel Header */}
          <div className="bg-gradient-to-r from-amber-400 to-orange-400 px-5 py-4">
            <div className="flex items-center justify-between">
              <h3 className="font-bold text-white text-lg">{selectedNode.label}</h3>
              <button
                onClick={() => setSelectedNode(null)}
                className="w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
              >
                <IoCloseSharp className="w-4 h-4 text-white" />
              </button>
            </div>
          </div>

          {/* Panel Content */}
          <div className="p-5 space-y-4 max-h-[400px] overflow-y-auto">
            {/* Content Section */}
            <div>
              <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                <IoBookOutline className="w-4 h-4 text-blue-500" />
                Nội dung
              </div>
              <p className="text-sm text-gray-600 leading-relaxed bg-gray-50 rounded-xl p-3">
                {selectedNode.content}
              </p>
            </div>

            {/* Resources Section */}
            {selectedNode.resources && selectedNode.resources.length > 0 && (
              <div>
                <div className="flex items-center gap-2 text-sm font-semibold text-gray-700 mb-2">
                  <IoLinkOutline className="w-4 h-4 text-green-500" />
                  Tài liệu tham khảo
                </div>
                <div className="space-y-2">
                  {selectedNode.resources.map((resource, index) => (
                    <a
                      key={index}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 p-3 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors group"
                    >
                      <div className="w-8 h-8 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                        <IoLinkOutline className="w-4 h-4 text-white" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-medium text-blue-700 group-hover:underline truncate">
                          {resource.title}
                        </p>
                        <p className="text-xs text-blue-500 truncate">{resource.url}</p>
                      </div>
                    </a>
                  ))}
                </div>
              </div>
            )}

            {/* Node Type */}
            <div className="flex items-center gap-2 pt-2 border-t border-gray-100">
              <span className="text-xs text-gray-500">Node Type:</span>
              <span className="px-2 py-1 text-xs bg-amber-100 text-amber-700 rounded-lg font-medium">
                {selectedNode.nodeType}
              </span>
            </div>
          </div>

          {/* Panel Footer */}
          <div className="px-5 py-3 bg-gray-50 border-t border-gray-100">
            <div className="flex items-center justify-center gap-2 text-sm text-green-600">
              <IoCheckmarkCircle className="w-4 h-4" />
              <span>Click vào node khác để xem chi tiết</span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AIRoadmapPreview;
