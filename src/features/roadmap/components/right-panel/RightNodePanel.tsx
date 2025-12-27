import type { XYPosition } from "@xyflow/react";
import { useState, type CSSProperties } from "react";
import {
  FaRegEdit,
  FaRegCopy,
  FaRegTrashAlt,
  FaLock,
  FaUnlock,
  FaChevronDown,
  FaChevronUp,
} from "react-icons/fa";
import { HiOutlineDuplicate } from "react-icons/hi";
import { BiCopy, BiReset } from "react-icons/bi";
import {
  MdOutlineFlipToFront,
  MdOutlineFlipToBack,
  MdContentCopy,
} from "react-icons/md";
import {
  IoClose,
  IoSettingsOutline,
  IoLayersOutline,
  IoColorPaletteOutline,
} from "react-icons/io5";
import {
  TbAlignBoxLeftTop,
  TbAlignBoxCenterMiddle,
  TbAlignBoxRightBottom,
  TbAlignLeft,
  TbAlignCenter,
  TbAlignRight,
} from "react-icons/tb";
import { RiFlipHorizontalLine, RiFlipVerticalLine } from "react-icons/ri";
import type { NodeData } from "../../../../types/Node";
import Content from "./content/Content";
import NodeProperties from "./Properties/NodeProperties";
import { CustomeNodeTypes } from "../../../../constants/roadmap-config";
import LabelProperties from "./Properties/LabelProperties";
import ParagraphProperties from "./Properties/ParagraphProperties";
import ResourceProperties from "./Properties/ResourceProperties";
import { useReactFlow } from "@xyflow/react";
import { toast } from "react-toastify";
import { useAppDispatch } from "../../../../store/hooks";
import { setSelectedComponent } from "../../../../store/slices/roadmap/editorSlice";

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
  const [isLocked, setIsLocked] = useState(false);
  const [showQuickActions, setShowQuickActions] = useState(true);
  const [showLayerControls, setShowLayerControls] = useState(false);
  const [showAlignment, setShowAlignment] = useState(false);
  const { setNodes, getNodes, getNode } = useReactFlow();
  const dispatch = useAppDispatch();

  // Close panel
  const handleClosePanel = () => {
    dispatch(setSelectedComponent({ id: null, type: null }));
  };

  // Get node type display name
  const getNodeTypeName = () => {
    switch (type) {
      case CustomeNodeTypes.RECTANGLE_TOPIC:
        return "Topic Node";
      case CustomeNodeTypes.LABEL:
        return "Label";
      case CustomeNodeTypes.LABELED_GROUP:
        return "Label";
      case CustomeNodeTypes.PARAGRAPH:
        return "Paragraph";
      case CustomeNodeTypes.RESOURCE:
        return "Resource";
      default:
        return "Node";
    }
  };

  // Duplicate node
  const handleDuplicate = () => {
    const currentNode = getNode(id);
    if (!currentNode) return;

    const newNode = {
      ...currentNode,
      id: `${currentNode.type}-${Date.now()}`,
      position: {
        x: currentNode.position.x + 50,
        y: currentNode.position.y + 50,
      },
      selected: false,
    };
    setNodes((nodes) => [...nodes, newNode]);
    toast.success("Node duplicated!");
  };

  // Delete node
  const handleDelete = () => {
    setNodes((nodes) => nodes.filter((node) => node.id !== id));
    toast.success("Node deleted!");
  };

  // Bring to front
  const handleBringToFront = () => {
    setNodes((nodes) => {
      const maxZ = Math.max(...nodes.map((n) => n.zIndex || 0));
      return nodes.map((node) =>
        node.id === id ? { ...node, zIndex: maxZ + 1 } : node
      );
    });
  };

  // Send to back
  const handleSendToBack = () => {
    setNodes((nodes) => {
      const minZ = Math.min(...nodes.map((n) => n.zIndex || 0));
      return nodes.map((node) =>
        node.id === id ? { ...node, zIndex: minZ - 1 } : node
      );
    });
  };

  // Copy style
  const handleCopyStyle = () => {
    const currentNode = getNode(id);
    if (currentNode?.style) {
      localStorage.setItem(
        "copiedNodeStyle",
        JSON.stringify(currentNode.style)
      );
      toast.success("Style copied!");
    }
  };

  // Paste style
  const handlePasteStyle = () => {
    const savedStyle = localStorage.getItem("copiedNodeStyle");
    if (savedStyle) {
      const style = JSON.parse(savedStyle);
      setNodes((nodes) =>
        nodes.map((node) =>
          node.id === id
            ? { ...node, style: { ...node.style, ...style } }
            : node
        )
      );
      toast.success("Style pasted!");
    }
  };

  // Copy node to clipboard
  const handleCopyNode = () => {
    const currentNode = getNode(id);
    if (currentNode) {
      localStorage.setItem("copiedNode", JSON.stringify(currentNode));
      toast.success("Node copied to clipboard!");
    }
  };

  // Reset style to default
  const handleResetStyle = () => {
    setNodes((nodes) =>
      nodes.map((node) =>
        node.id === id
          ? {
              ...node,
              style: {
                backgroundColor: "#fbbf24",
                borderColor: "#d97706",
                color: "#000000",
                fontSize: 14,
              },
            }
          : node
      )
    );
    toast.success("Style reset to default!");
  };

  // Lock/Unlock node
  const handleToggleLock = () => {
    setIsLocked(!isLocked);
    setNodes((nodes) =>
      nodes.map((node) =>
        node.id === id ? { ...node, draggable: isLocked } : node
      )
    );
    toast.info(isLocked ? "Node unlocked" : "Node locked");
  };

  // Align nodes
  const handleAlignLeft = () => {
    const allNodes = getNodes();
    const selectedNodes = allNodes.filter((n) => n.selected);
    if (selectedNodes.length < 2) return;

    const minX = Math.min(...selectedNodes.map((n) => n.position.x));
    setNodes((nodes) =>
      nodes.map((node) =>
        node.selected
          ? { ...node, position: { ...node.position, x: minX } }
          : node
      )
    );
  };

  const handleAlignCenter = () => {
    const allNodes = getNodes();
    const selectedNodes = allNodes.filter((n) => n.selected);
    if (selectedNodes.length < 2) return;

    const avgX =
      selectedNodes.reduce(
        (sum, n) => sum + n.position.x + (n.measured?.width || 0) / 2,
        0
      ) / selectedNodes.length;
    setNodes((nodes) =>
      nodes.map((node) =>
        node.selected
          ? {
              ...node,
              position: {
                ...node.position,
                x: avgX - (node.measured?.width || 0) / 2,
              },
            }
          : node
      )
    );
  };

  const handleAlignRight = () => {
    const allNodes = getNodes();
    const selectedNodes = allNodes.filter((n) => n.selected);
    if (selectedNodes.length < 2) return;

    const maxX = Math.max(
      ...selectedNodes.map((n) => n.position.x + (n.measured?.width || 0))
    );
    setNodes((nodes) =>
      nodes.map((node) =>
        node.selected
          ? {
              ...node,
              position: {
                ...node.position,
                x: maxX - (node.measured?.width || 0),
              },
            }
          : node
      )
    );
  };

  const handleAlignTop = () => {
    const allNodes = getNodes();
    const selectedNodes = allNodes.filter((n) => n.selected);
    if (selectedNodes.length < 2) return;

    const minY = Math.min(...selectedNodes.map((n) => n.position.y));
    setNodes((nodes) =>
      nodes.map((node) =>
        node.selected
          ? { ...node, position: { ...node.position, y: minY } }
          : node
      )
    );
  };

  const handleAlignMiddle = () => {
    const allNodes = getNodes();
    const selectedNodes = allNodes.filter((n) => n.selected);
    if (selectedNodes.length < 2) return;

    const avgY =
      selectedNodes.reduce(
        (sum, n) => sum + n.position.y + (n.measured?.height || 0) / 2,
        0
      ) / selectedNodes.length;
    setNodes((nodes) =>
      nodes.map((node) =>
        node.selected
          ? {
              ...node,
              position: {
                ...node.position,
                y: avgY - (node.measured?.height || 0) / 2,
              },
            }
          : node
      )
    );
  };

  const handleAlignBottom = () => {
    const allNodes = getNodes();
    const selectedNodes = allNodes.filter((n) => n.selected);
    if (selectedNodes.length < 2) return;

    const maxY = Math.max(
      ...selectedNodes.map((n) => n.position.y + (n.measured?.height || 0))
    );
    setNodes((nodes) =>
      nodes.map((node) =>
        node.selected
          ? {
              ...node,
              position: {
                ...node.position,
                y: maxY - (node.measured?.height || 0),
              },
            }
          : node
      )
    );
  };

  // Resize - make same size as selected
  const handleMatchWidth = () => {
    const currentNode = getNode(id);
    if (!currentNode?.measured?.width) return;

    setNodes((nodes) =>
      nodes.map((node) =>
        node.selected && node.id !== id
          ? {
              ...node,
              measured: {
                ...node.measured,
                width: currentNode.measured?.width,
              },
            }
          : node
      )
    );
  };

  const handleMatchHeight = () => {
    const currentNode = getNode(id);
    if (!currentNode?.measured?.height) return;

    setNodes((nodes) =>
      nodes.map((node) =>
        node.selected && node.id !== id
          ? {
              ...node,
              measured: {
                ...node.measured,
                height: currentNode.measured?.height,
              },
            }
          : node
      )
    );
  };

  return (
    <div className="h-full flex flex-col bg-white">
      {type === CustomeNodeTypes.RECTANGLE_TOPIC ? (
        <>
          {/* Header */}
          <div className="bg-gradient-to-r from-amber-500 to-orange-500 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <IoSettingsOutline className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-white font-bold text-sm">
                  {getNodeTypeName()}
                </h2>
                <p
                  className="text-white/80 text-xs truncate max-w-[120px]"
                  title={data.label}
                >
                  {data.label || "Untitled"}
                </p>
              </div>
            </div>
            <button
              onClick={handleClosePanel}
              className="w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <IoClose className="w-4 h-4 text-white" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {/* Quick Actions - Collapsible */}
            <div className="bg-gray-50 rounded-xl overflow-hidden">
              <button
                onClick={() => setShowQuickActions(!showQuickActions)}
                className="w-full px-3 py-2.5 flex items-center justify-between hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <IoSettingsOutline className="w-4 h-4 text-blue-500" />
                  <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                    Quick Actions
                  </span>
                </div>
                {showQuickActions ? (
                  <FaChevronUp className="w-3 h-3 text-gray-400" />
                ) : (
                  <FaChevronDown className="w-3 h-3 text-gray-400" />
                )}
              </button>
              {showQuickActions && (
                <div className="px-3 pb-3">
                  <div className="grid grid-cols-5 gap-1.5">
                    <button
                      onClick={handleDuplicate}
                      className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-blue-600"
                      title="Duplicate (Ctrl+D)"
                    >
                      <HiOutlineDuplicate className="w-4 h-4" />
                      <span className="text-[9px]">Duplicate</span>
                    </button>
                    <button
                      onClick={handleCopyNode}
                      className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-blue-600"
                      title="Copy Node"
                    >
                      <MdContentCopy className="w-4 h-4" />
                      <span className="text-[9px]">Copy</span>
                    </button>
                    <button
                      onClick={handleDelete}
                      className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-red-500"
                      title="Delete (Del)"
                    >
                      <FaRegTrashAlt className="w-3.5 h-3.5" />
                      <span className="text-[9px]">Delete</span>
                    </button>
                    <button
                      onClick={handleToggleLock}
                      className={`flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all ${
                        isLocked
                          ? "text-orange-500"
                          : "text-gray-600 hover:text-orange-500"
                      }`}
                      title={isLocked ? "Unlock" : "Lock"}
                    >
                      {isLocked ? (
                        <FaLock className="w-3.5 h-3.5" />
                      ) : (
                        <FaUnlock className="w-3.5 h-3.5" />
                      )}
                      <span className="text-[9px]">
                        {isLocked ? "Unlock" : "Lock"}
                      </span>
                    </button>
                    <button
                      onClick={handleResetStyle}
                      className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-amber-600"
                      title="Reset Style"
                    >
                      <BiReset className="w-4 h-4" />
                      <span className="text-[9px]">Reset</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Layer Controls - Collapsible */}
            <div className="bg-gray-50 rounded-xl overflow-hidden">
              <button
                onClick={() => setShowLayerControls(!showLayerControls)}
                className="w-full px-3 py-2.5 flex items-center justify-between hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <IoLayersOutline className="w-4 h-4 text-purple-500" />
                  <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                    Layer & Style
                  </span>
                </div>
                {showLayerControls ? (
                  <FaChevronUp className="w-3 h-3 text-gray-400" />
                ) : (
                  <FaChevronDown className="w-3 h-3 text-gray-400" />
                )}
              </button>
              {showLayerControls && (
                <div className="px-3 pb-3">
                  <div className="grid grid-cols-4 gap-1.5">
                    <button
                      onClick={handleBringToFront}
                      className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-purple-600"
                      title="Bring to Front"
                    >
                      <MdOutlineFlipToFront className="w-4 h-4" />
                      <span className="text-[9px]">Front</span>
                    </button>
                    <button
                      onClick={handleSendToBack}
                      className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-purple-600"
                      title="Send to Back"
                    >
                      <MdOutlineFlipToBack className="w-4 h-4" />
                      <span className="text-[9px]">Back</span>
                    </button>
                    <button
                      onClick={handleCopyStyle}
                      className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-green-600"
                      title="Copy Style"
                    >
                      <BiCopy className="w-4 h-4" />
                      <span className="text-[9px]">Copy</span>
                    </button>
                    <button
                      onClick={handlePasteStyle}
                      className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-green-600"
                      title="Paste Style"
                    >
                      <FaRegCopy className="w-4 h-4" />
                      <span className="text-[9px]">Paste</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Alignment - Collapsible */}
            <div className="bg-gray-50 rounded-xl overflow-hidden">
              <button
                onClick={() => setShowAlignment(!showAlignment)}
                className="w-full px-3 py-2.5 flex items-center justify-between hover:bg-gray-100 transition-colors"
              >
                <div className="flex items-center gap-2">
                  <TbAlignCenter className="w-4 h-4 text-indigo-500" />
                  <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                    Align (Multi-select)
                  </span>
                </div>
                {showAlignment ? (
                  <FaChevronUp className="w-3 h-3 text-gray-400" />
                ) : (
                  <FaChevronDown className="w-3 h-3 text-gray-400" />
                )}
              </button>
              {showAlignment && (
                <div className="px-3 pb-3">
                  <div className="grid grid-cols-6 gap-1">
                    <button
                      onClick={handleAlignLeft}
                      className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-indigo-600"
                      title="Align Left"
                    >
                      <TbAlignLeft className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleAlignCenter}
                      className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-indigo-600"
                      title="Align Center"
                    >
                      <TbAlignCenter className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleAlignRight}
                      className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-indigo-600"
                      title="Align Right"
                    >
                      <TbAlignRight className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleAlignTop}
                      className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-indigo-600"
                      title="Align Top"
                    >
                      <TbAlignBoxLeftTop className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleAlignMiddle}
                      className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-indigo-600"
                      title="Align Middle"
                    >
                      <TbAlignBoxCenterMiddle className="w-4 h-4" />
                    </button>
                    <button
                      onClick={handleAlignBottom}
                      className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-indigo-600"
                      title="Align Bottom"
                    >
                      <TbAlignBoxRightBottom className="w-4 h-4" />
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-1.5 mt-2">
                    <button
                      onClick={handleMatchWidth}
                      className="flex items-center justify-center gap-1.5 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-teal-600 text-[10px]"
                      title="Match Width"
                    >
                      <RiFlipHorizontalLine className="w-4 h-4" />
                      <span>Match Width</span>
                    </button>
                    <button
                      onClick={handleMatchHeight}
                      className="flex items-center justify-center gap-1.5 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-teal-600 text-[10px]"
                      title="Match Height"
                    >
                      <RiFlipVerticalLine className="w-4 h-4" />
                      <span>Match Height</span>
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Properties Section */}
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-3">
                <IoColorPaletteOutline className="w-4 h-4 text-amber-500" />
                <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                  Appearance
                </span>
              </div>
              <NodeProperties {...props} />
            </div>
          </div>

          {/* Footer - Edit Content Button */}
          <div className="p-4 border-t border-gray-200 bg-gray-50">
            <button
              onClick={() => setOpenContent(true)}
              className="w-full flex items-center justify-center gap-2 px-4 py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm font-semibold rounded-xl hover:from-purple-600 hover:to-blue-600 transition-all duration-200 shadow-lg shadow-purple-500/25"
            >
              <FaRegEdit className="w-4 h-4" />
              Edit Content
            </button>
          </div>
          {openContent && (
            <div className="fixed top-5 left-40 right-40 bottom-5 z-[200]">
              <Content
                id={id}
                content={data.content}
                setOpenContent={setOpenContent}
                type="edit"
                nodeTitle={data.label}
              />
            </div>
          )}
          {openContent && (
            <div
              className="fixed inset-0 bg-black/50 z-[199]"
              onClick={() => setOpenContent(false)}
            ></div>
          )}
        </>
      ) : type === CustomeNodeTypes.LABEL ||
        type === CustomeNodeTypes.LABELED_GROUP ? (
        <div className="h-full flex flex-col bg-white">
          {/* Header */}
          <div className="bg-gradient-to-r from-blue-500 to-cyan-500 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <IoSettingsOutline className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-white font-bold text-sm">
                  {getNodeTypeName()}
                </h2>
                <p
                  className="text-white/80 text-xs truncate max-w-[120px]"
                  title={data.label}
                >
                  {data.label || "Label"}
                </p>
              </div>
            </div>
            <button
              onClick={handleClosePanel}
              className="w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <IoClose className="w-4 h-4 text-white" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {/* Quick Actions */}
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-2">
                <IoSettingsOutline className="w-4 h-4 text-blue-500" />
                <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                  Quick Actions
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                <button
                  onClick={handleDuplicate}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-blue-600"
                  title="Duplicate"
                >
                  <HiOutlineDuplicate className="w-4 h-4" />
                  <span className="text-[9px]">Duplicate</span>
                </button>
                <button
                  onClick={handleCopyNode}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-blue-600"
                  title="Copy"
                >
                  <MdContentCopy className="w-4 h-4" />
                  <span className="text-[9px]">Copy</span>
                </button>
                <button
                  onClick={handleDelete}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-red-500"
                  title="Delete"
                >
                  <FaRegTrashAlt className="w-3.5 h-3.5" />
                  <span className="text-[9px]">Delete</span>
                </button>
                <button
                  onClick={handleToggleLock}
                  className={`flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all ${
                    isLocked
                      ? "text-orange-500"
                      : "text-gray-600 hover:text-orange-500"
                  }`}
                  title={isLocked ? "Unlock" : "Lock"}
                >
                  {isLocked ? (
                    <FaLock className="w-3.5 h-3.5" />
                  ) : (
                    <FaUnlock className="w-3.5 h-3.5" />
                  )}
                  <span className="text-[9px]">
                    {isLocked ? "Unlock" : "Lock"}
                  </span>
                </button>
                <button
                  onClick={handleResetStyle}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-amber-600"
                  title="Reset"
                >
                  <BiReset className="w-4 h-4" />
                  <span className="text-[9px]">Reset</span>
                </button>
              </div>
            </div>

            {/* Layer Controls */}
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-2">
                <IoLayersOutline className="w-4 h-4 text-purple-500" />
                <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                  Layer
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                <button
                  onClick={handleBringToFront}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-purple-600"
                  title="Front"
                >
                  <MdOutlineFlipToFront className="w-4 h-4" />
                  <span className="text-[9px]">Front</span>
                </button>
                <button
                  onClick={handleSendToBack}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-purple-600"
                  title="Back"
                >
                  <MdOutlineFlipToBack className="w-4 h-4" />
                  <span className="text-[9px]">Back</span>
                </button>
                <button
                  onClick={handleCopyStyle}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-green-600"
                  title="Copy Style"
                >
                  <BiCopy className="w-4 h-4" />
                  <span className="text-[9px]">Copy</span>
                </button>
                <button
                  onClick={handlePasteStyle}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-green-600"
                  title="Paste Style"
                >
                  <FaRegCopy className="w-4 h-4" />
                  <span className="text-[9px]">Paste</span>
                </button>
              </div>
            </div>

            {/* Properties */}
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-3">
                <IoColorPaletteOutline className="w-4 h-4 text-cyan-500" />
                <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                  Appearance
                </span>
              </div>
              <LabelProperties {...props} />
            </div>
          </div>
        </div>
      ) : type === CustomeNodeTypes.PARAGRAPH ? (
        <div className="h-full flex flex-col bg-white">
          {/* Header */}
          <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <IoSettingsOutline className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-white font-bold text-sm">
                  {getNodeTypeName()}
                </h2>
                <p className="text-white/80 text-xs truncate max-w-[120px]">
                  Text Block
                </p>
              </div>
            </div>
            <button
              onClick={handleClosePanel}
              className="w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <IoClose className="w-4 h-4 text-white" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {/* Quick Actions */}
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-2">
                <IoSettingsOutline className="w-4 h-4 text-green-500" />
                <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                  Quick Actions
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                <button
                  onClick={handleDuplicate}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-blue-600"
                  title="Duplicate"
                >
                  <HiOutlineDuplicate className="w-4 h-4" />
                  <span className="text-[9px]">Duplicate</span>
                </button>
                <button
                  onClick={handleCopyNode}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-blue-600"
                  title="Copy"
                >
                  <MdContentCopy className="w-4 h-4" />
                  <span className="text-[9px]">Copy</span>
                </button>
                <button
                  onClick={handleDelete}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-red-500"
                  title="Delete"
                >
                  <FaRegTrashAlt className="w-3.5 h-3.5" />
                  <span className="text-[9px]">Delete</span>
                </button>
                <button
                  onClick={handleToggleLock}
                  className={`flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all ${
                    isLocked
                      ? "text-orange-500"
                      : "text-gray-600 hover:text-orange-500"
                  }`}
                  title={isLocked ? "Unlock" : "Lock"}
                >
                  {isLocked ? (
                    <FaLock className="w-3.5 h-3.5" />
                  ) : (
                    <FaUnlock className="w-3.5 h-3.5" />
                  )}
                  <span className="text-[9px]">
                    {isLocked ? "Unlock" : "Lock"}
                  </span>
                </button>
                <button
                  onClick={handleResetStyle}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-amber-600"
                  title="Reset"
                >
                  <BiReset className="w-4 h-4" />
                  <span className="text-[9px]">Reset</span>
                </button>
              </div>
            </div>

            {/* Layer Controls */}
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-2">
                <IoLayersOutline className="w-4 h-4 text-purple-500" />
                <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                  Layer
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                <button
                  onClick={handleBringToFront}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-purple-600"
                  title="Front"
                >
                  <MdOutlineFlipToFront className="w-4 h-4" />
                  <span className="text-[9px]">Front</span>
                </button>
                <button
                  onClick={handleSendToBack}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-purple-600"
                  title="Back"
                >
                  <MdOutlineFlipToBack className="w-4 h-4" />
                  <span className="text-[9px]">Back</span>
                </button>
                <button
                  onClick={handleCopyStyle}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-green-600"
                  title="Copy Style"
                >
                  <BiCopy className="w-4 h-4" />
                  <span className="text-[9px]">Copy</span>
                </button>
                <button
                  onClick={handlePasteStyle}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-green-600"
                  title="Paste Style"
                >
                  <FaRegCopy className="w-4 h-4" />
                  <span className="text-[9px]">Paste</span>
                </button>
              </div>
            </div>

            {/* Properties */}
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-3">
                <IoColorPaletteOutline className="w-4 h-4 text-emerald-500" />
                <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                  Appearance
                </span>
              </div>
              <ParagraphProperties {...props} />
            </div>
          </div>
        </div>
      ) : type === CustomeNodeTypes.RESOURCE ? (
        <div className="h-full flex flex-col bg-white">
          {/* Header */}
          <div className="bg-gradient-to-r from-purple-500 to-pink-500 px-4 py-3 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                <IoSettingsOutline className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-white font-bold text-sm">
                  {getNodeTypeName()}
                </h2>
                <p className="text-white/80 text-xs truncate max-w-[120px]">
                  Resource Link
                </p>
              </div>
            </div>
            <button
              onClick={handleClosePanel}
              className="w-8 h-8 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
            >
              <IoClose className="w-4 h-4 text-white" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-4 space-y-3">
            {/* Quick Actions */}
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-2">
                <IoSettingsOutline className="w-4 h-4 text-purple-500" />
                <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                  Quick Actions
                </span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                <button
                  onClick={handleDuplicate}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-blue-600"
                  title="Duplicate"
                >
                  <HiOutlineDuplicate className="w-4 h-4" />
                  <span className="text-[9px]">Duplicate</span>
                </button>
                <button
                  onClick={handleCopyNode}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-blue-600"
                  title="Copy"
                >
                  <MdContentCopy className="w-4 h-4" />
                  <span className="text-[9px]">Copy</span>
                </button>
                <button
                  onClick={handleDelete}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-red-500"
                  title="Delete"
                >
                  <FaRegTrashAlt className="w-3.5 h-3.5" />
                  <span className="text-[9px]">Delete</span>
                </button>
                <button
                  onClick={handleToggleLock}
                  className={`flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all ${
                    isLocked
                      ? "text-orange-500"
                      : "text-gray-600 hover:text-orange-500"
                  }`}
                  title={isLocked ? "Unlock" : "Lock"}
                >
                  {isLocked ? (
                    <FaLock className="w-3.5 h-3.5" />
                  ) : (
                    <FaUnlock className="w-3.5 h-3.5" />
                  )}
                  <span className="text-[9px]">
                    {isLocked ? "Unlock" : "Lock"}
                  </span>
                </button>
                <button
                  onClick={handleResetStyle}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-amber-600"
                  title="Reset"
                >
                  <BiReset className="w-4 h-4" />
                  <span className="text-[9px]">Reset</span>
                </button>
              </div>
            </div>

            {/* Layer Controls */}
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-2">
                <IoLayersOutline className="w-4 h-4 text-purple-500" />
                <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                  Layer
                </span>
              </div>
              <div className="grid grid-cols-4 gap-1.5">
                <button
                  onClick={handleBringToFront}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-purple-600"
                  title="Front"
                >
                  <MdOutlineFlipToFront className="w-4 h-4" />
                  <span className="text-[9px]">Front</span>
                </button>
                <button
                  onClick={handleSendToBack}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-purple-600"
                  title="Back"
                >
                  <MdOutlineFlipToBack className="w-4 h-4" />
                  <span className="text-[9px]">Back</span>
                </button>
                <button
                  onClick={handleCopyStyle}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-green-600"
                  title="Copy Style"
                >
                  <BiCopy className="w-4 h-4" />
                  <span className="text-[9px]">Copy</span>
                </button>
                <button
                  onClick={handlePasteStyle}
                  className="flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all text-gray-600 hover:text-green-600"
                  title="Paste Style"
                >
                  <FaRegCopy className="w-4 h-4" />
                  <span className="text-[9px]">Paste</span>
                </button>
              </div>
            </div>

            {/* Properties */}
            <div className="bg-gray-50 rounded-xl p-3">
              <div className="flex items-center gap-2 mb-3">
                <IoColorPaletteOutline className="w-4 h-4 text-pink-500" />
                <span className="text-xs font-semibold text-gray-700 uppercase tracking-wide">
                  Settings
                </span>
              </div>
              <ResourceProperties {...props} />
            </div>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default RightNodePanel;
