import type { XYPosition } from "@xyflow/react";
import { useState, type CSSProperties } from "react";
import { FaRegEdit, FaRegCopy, FaRegTrashAlt, FaLock, FaUnlock } from "react-icons/fa";
import { HiOutlineDuplicate } from "react-icons/hi";
import { BiCopy, BiReset } from "react-icons/bi";
import { MdOutlineFlipToFront, MdOutlineFlipToBack, MdContentCopy } from "react-icons/md";
import { 
  TbAlignBoxLeftTop, 
  TbAlignBoxCenterMiddle, 
  TbAlignBoxRightBottom,
  TbAlignLeft,
  TbAlignCenter,
  TbAlignRight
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
  const { setNodes, getNodes, getNode } = useReactFlow();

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
      localStorage.setItem("copiedNodeStyle", JSON.stringify(currentNode.style));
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
          node.id === id ? { ...node, style: { ...node.style, ...style } } : node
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
        node.selected ? { ...node, position: { ...node.position, x: minX } } : node
      )
    );
  };

  const handleAlignCenter = () => {
    const allNodes = getNodes();
    const selectedNodes = allNodes.filter((n) => n.selected);
    if (selectedNodes.length < 2) return;
    
    const avgX = selectedNodes.reduce((sum, n) => sum + n.position.x + (n.measured?.width || 0) / 2, 0) / selectedNodes.length;
    setNodes((nodes) =>
      nodes.map((node) =>
        node.selected ? { ...node, position: { ...node.position, x: avgX - (node.measured?.width || 0) / 2 } } : node
      )
    );
  };

  const handleAlignRight = () => {
    const allNodes = getNodes();
    const selectedNodes = allNodes.filter((n) => n.selected);
    if (selectedNodes.length < 2) return;
    
    const maxX = Math.max(...selectedNodes.map((n) => n.position.x + (n.measured?.width || 0)));
    setNodes((nodes) =>
      nodes.map((node) =>
        node.selected ? { ...node, position: { ...node.position, x: maxX - (node.measured?.width || 0) } } : node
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
        node.selected ? { ...node, position: { ...node.position, y: minY } } : node
      )
    );
  };

  const handleAlignMiddle = () => {
    const allNodes = getNodes();
    const selectedNodes = allNodes.filter((n) => n.selected);
    if (selectedNodes.length < 2) return;
    
    const avgY = selectedNodes.reduce((sum, n) => sum + n.position.y + (n.measured?.height || 0) / 2, 0) / selectedNodes.length;
    setNodes((nodes) =>
      nodes.map((node) =>
        node.selected ? { ...node, position: { ...node.position, y: avgY - (node.measured?.height || 0) / 2 } } : node
      )
    );
  };

  const handleAlignBottom = () => {
    const allNodes = getNodes();
    const selectedNodes = allNodes.filter((n) => n.selected);
    if (selectedNodes.length < 2) return;
    
    const maxY = Math.max(...selectedNodes.map((n) => n.position.y + (n.measured?.height || 0)));
    setNodes((nodes) =>
      nodes.map((node) =>
        node.selected ? { ...node, position: { ...node.position, y: maxY - (node.measured?.height || 0) } } : node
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
          ? { ...node, measured: { ...node.measured, width: currentNode.measured?.width } }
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
          ? { ...node, measured: { ...node.measured, height: currentNode.measured?.height } }
          : node
      )
    );
  };

  return (
    <div className="h-full">
      {type === CustomeNodeTypes.RECTANGLE_TOPIC ? (
        <>
          <div className="h-full w-full p-5 pb-0 flex flex-col overflow-y-auto">
            <div className="mb-4">
              <h2 className="text-lg font-semibold text-gray-800 mb-1">Node Properties</h2>
              <p className="text-sm text-gray-500">Edit the properties of the selected node</p>
            </div>
            
            {/* Quick Actions */}
            <div className="mb-4 p-3 bg-gray-50 rounded-xl">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Quick Actions</p>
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
                  className={`flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all ${isLocked ? 'text-orange-500' : 'text-gray-600 hover:text-orange-500'}`}
                  title={isLocked ? "Unlock" : "Lock"}
                >
                  {isLocked ? <FaLock className="w-3.5 h-3.5" /> : <FaUnlock className="w-3.5 h-3.5" />}
                  <span className="text-[9px]">{isLocked ? "Unlock" : "Lock"}</span>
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

            {/* Layer Controls */}
            <div className="mb-4 p-3 bg-gray-50 rounded-xl">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Layer</p>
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

            {/* Alignment (for multiple selected nodes) */}
            <div className="mb-4 p-3 bg-gray-50 rounded-xl">
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Align (Multi-select)</p>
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
            
            <NodeProperties {...props} />
            
            <div className="mt-4 pt-4 pb-6 border-t border-gray-200">
              <button
                onClick={() => setOpenContent(true)}
                className="w-full flex items-center justify-center gap-2 px-4 py-2.5 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm font-medium rounded-xl hover:from-purple-600 hover:to-blue-600 transition-all duration-200 shadow-sm"
              >
                <FaRegEdit className="w-4 h-4" />
                Edit Content
              </button>
            </div>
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
      ) : type === CustomeNodeTypes.LABEL ? (
        <div className="h-full w-full p-5 overflow-y-auto">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-1">Label Properties</h2>
            <p className="text-sm text-gray-500">Edit the label settings</p>
          </div>
          
          {/* Quick Actions for Label */}
          <div className="mb-4 p-3 bg-gray-50 rounded-xl">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Quick Actions</p>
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
                className={`flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all ${isLocked ? 'text-orange-500' : 'text-gray-600 hover:text-orange-500'}`}
                title={isLocked ? "Unlock" : "Lock"}
              >
                {isLocked ? <FaLock className="w-3.5 h-3.5" /> : <FaUnlock className="w-3.5 h-3.5" />}
                <span className="text-[9px]">{isLocked ? "Unlock" : "Lock"}</span>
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

          {/* Layer Controls */}
          <div className="mb-4 p-3 bg-gray-50 rounded-xl">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Layer</p>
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
          
          <LabelProperties {...props} />
        </div>
      ) : type === CustomeNodeTypes.PARAGRAPH ? (
        <div className="h-full w-full p-5 overflow-y-auto">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-1">Paragraph Properties</h2>
            <p className="text-sm text-gray-500">Edit the paragraph settings</p>
          </div>
          
          {/* Quick Actions for Paragraph */}
          <div className="mb-4 p-3 bg-gray-50 rounded-xl">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Quick Actions</p>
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
                className={`flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all ${isLocked ? 'text-orange-500' : 'text-gray-600 hover:text-orange-500'}`}
                title={isLocked ? "Unlock" : "Lock"}
              >
                {isLocked ? <FaLock className="w-3.5 h-3.5" /> : <FaUnlock className="w-3.5 h-3.5" />}
                <span className="text-[9px]">{isLocked ? "Unlock" : "Lock"}</span>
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

          {/* Layer Controls */}
          <div className="mb-4 p-3 bg-gray-50 rounded-xl">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Layer</p>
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
          
          <ParagraphProperties {...props} />
        </div>
      ) : type === CustomeNodeTypes.RESOURCE ? (
        <div className="h-full w-full p-5 overflow-y-auto">
          <div className="mb-4">
            <h2 className="text-lg font-semibold text-gray-800 mb-1">Resource Properties</h2>
            <p className="text-sm text-gray-500">Edit the resource settings</p>
          </div>
          
          {/* Quick Actions for Resource */}
          <div className="mb-4 p-3 bg-gray-50 rounded-xl">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Quick Actions</p>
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
                className={`flex flex-col items-center gap-1 p-2 rounded-lg hover:bg-white hover:shadow-sm transition-all ${isLocked ? 'text-orange-500' : 'text-gray-600 hover:text-orange-500'}`}
                title={isLocked ? "Unlock" : "Lock"}
              >
                {isLocked ? <FaLock className="w-3.5 h-3.5" /> : <FaUnlock className="w-3.5 h-3.5" />}
                <span className="text-[9px]">{isLocked ? "Unlock" : "Lock"}</span>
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

          {/* Layer Controls */}
          <div className="mb-4 p-3 bg-gray-50 rounded-xl">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">Layer</p>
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
          
          <ResourceProperties {...props} />
        </div>
      ) : null}
    </div>
  );
}

export default RightNodePanel;
