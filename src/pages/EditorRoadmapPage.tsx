import {
  getNodesBounds,
  getViewportForBounds,
  useEdgesState,
  useNodesState,
  useReactFlow,
  type Edge,
  type Node,
} from "@xyflow/react";
import { Allotment } from "allotment";
import { useEffect, useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";
import { Bounce, toast, ToastContainer } from "react-toastify";
import EditorHeader from "../components/Header/EditorHeader";
import EditorToolbar from "../features/roadmap/components/editor-toolbar/EditorToolbar";
import RightPanel from "../features/roadmap/components/right-panel/RightPanel";
import RoadmapCanvas from "../features/roadmap/RoadmapEditor";
import { RoadmapService } from "../features/roadmap/services/roadmap.service";
import {
  convertToEdge,
  convertToEdges,
  convertToTopic,
  convertToTopics,
  dataURLtoFile,
} from "../features/roadmap/utils/convert-data";
import socket from "../socket/socket";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setRoadmapId } from "../store/slices/roadmap/editorSlice";
import type {
  EdgeResponse,
  NodeResponse,
  RoadmapCategory,
  RoadmapResponse,
} from "../types/dto/roadmap.dto";
import { useUndoRedo } from "../features/roadmap/hooks/useUndoRedo";
import { UndoRedoContext } from "../features/roadmap/context/UndoRedoContext";
import { toPng } from "html-to-image";

function EditorRoadmapPage() {
  const { id } = useParams();
  const location = useLocation();

  const navigate = useNavigate();

  const [nodes, setNodes] = useNodesState<Node>([]);
  const [edges, setEdges] = useEdgesState<Edge>([]);
  const [roadmap, setRoadmap] = useState<RoadmapResponse>();
  const [isLoading, setIsLoading] = useState(true);
  const [roadmapCategories, setRoadmapCategories] = useState<RoadmapCategory[]>(
    []
  );

  // Undo/Redo hook
  const { undo, redo, canUndo, canRedo, takeSnapshot } = useUndoRedo(
    nodes,
    edges,
    setNodes,
    setEdges
  );

  const dispatch = useAppDispatch();
  const selectedId = useAppSelector(
    (state) => state.roadmap.editor.selectedComponent.id
  );
  const userId = useAppSelector((state) => state.auth.user.profile?.id);

  const { getNodes } = useReactFlow();
  const imageWidth = 1024;
  const imageHeight = 768;
  const handleGetRoadmapImage = async () => {
    const nodesBounds = getNodesBounds(getNodes());
    const viewport = getViewportForBounds(
      nodesBounds,
      imageWidth,
      imageHeight,
      0.5,
      2,
      0
    );

    const viewportElement = document.querySelector(
      ".react-flow__viewport"
    ) as HTMLElement | null;

    if (!viewportElement) return;

    const dataUrl = await toPng(viewportElement, {
      backgroundColor: "#1a365d",
      width: imageWidth,
      height: imageHeight,
      pixelRatio: 2,
      style: {
        width: `${imageWidth}px`,
        height: `${imageHeight}px`,
        transform: `translate(${viewport.x}px, ${viewport.y}px) scale(${viewport.zoom})`,
      },
    });

    const file = dataURLtoFile(dataUrl, "roadmap.png");

    try {
      if (id) await RoadmapService.updateImageOfRoadmap(id, file);
    } catch (err) {
      console.log(err);
    }
  };
  // Keyboard shortcut for Undo/Redo
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key === "z") {
        if (e.shiftKey) {
          e.preventDefault();
          redo();
        } else {
          e.preventDefault();
          undo();
        }
      }
      if ((e.ctrlKey || e.metaKey) && e.key === "y") {
        e.preventDefault();
        redo();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [undo, redo]);

  useEffect(() => {
    if (!id) return;

    socket.emit("join_roadmap", id);

    // --- NODE UPDATED ---
    const handleUpdateNode = (res: NodeResponse) => {
      console.log("Socket received updated_node_roadmap:", res);
      const newNode = convertToTopic(res);
      setNodes((prev) => [...prev.filter((e) => e.id !== newNode.id), newNode]);
    };

    // --- EDGE UPDATED ---
    const handleUpdateEdge = (res: EdgeResponse) => {
      console.log("Socket received updated_edge_roadmap:", res);
      const newEdge = convertToEdge(res);
      setEdges((prev) => [...prev.filter((e) => e.id !== newEdge.id), newEdge]);
    };

    // --- EDGE DELETED ---
    const handleDeleteEdge = ({ edgeId }: { edgeId: string }) => {
      setEdges((prev) => prev.filter((e) => e.id !== edgeId));
    };

    // --- NODE DELETED ---
    const handleDeleteNode = ({ nodeId }: { nodeId: string }) => {
      setNodes((prev) => prev.filter((e) => e.id !== nodeId));
    };

    // --- ROADMAP INFO UPDATED ---
    const handleUpdateInfo = (data: {
      roadmapId: string;
      name: string;
      description: string;
      roadmapCategoryId: string;
    }) => {
      console.log("receive info roadmap update: ", data);
      setRoadmap((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          id: data.roadmapId ?? prev.id,
          name: data.name ?? prev.name,
          description: data.description ?? prev.description,
          category:
            roadmapCategories.find((c) => c.id === data.roadmapCategoryId) ??
            prev.category,
        };
      });
    };

    const handleLeaveRoadmap = ({ userId }: { userId: string }) => {
      const pointer = document.querySelector(`svg[data-socket-id="${userId}"]`);
      if (pointer) pointer.remove();
      console.log("pointer removed");
    };
    const dataLeave = {
      userId,
      roadmapId: id,
    };

    // Rời trang hoặc reload hoặc đóng tab
    const handleBeforeUnload = () => {
      socket.emit("on_leave_roadmap", dataLeave);
      console.log("capture");
      handleGetRoadmapImage();
    };

    window.addEventListener("beforeunload", handleBeforeUnload);
    socket.on("updated_node_roadmap", handleUpdateNode);
    socket.on("updated_edge_roadmap", handleUpdateEdge);
    socket.on("on_deleted_edge", handleDeleteEdge);
    socket.on("on_deleted_node", handleDeleteNode);
    socket.on("updated_info_roadmap", handleUpdateInfo);
    socket.on("updated_leave_roadmap", handleLeaveRoadmap);

    return () => {
      socket.emit("on_leave_roadmap", dataLeave);

      socket.off("updated_node_roadmap", handleUpdateNode);
      socket.off("updated_edge_roadmap", handleUpdateEdge);
      socket.off("on_deleted_edge", handleDeleteEdge);
      socket.off("on_deleted_node", handleDeleteNode);
      socket.off("updated_info_roadmap", handleUpdateInfo);
      socket.off("updated_leave_roadmap", handleLeaveRoadmap);
    };
  }, [id, userId, roadmapCategories, setNodes, setEdges]);

  useEffect(() => {
    if (id === undefined) {
      toast.error("URR is invalid");
      return;
    }
    setIsLoading(true);
    // fetch data
    RoadmapService.getRoadmapById(id)
      .then((res) => {
        const roadmap = res?.result;
        setRoadmap(roadmap);

        setNodes(convertToTopics(roadmap?.nodes || []));
        setEdges(convertToEdges(roadmap?.edges || []));
        dispatch(setRoadmapId(roadmap?.id));
      })
      .catch((err) => {
        console.log(err);
        // Check for 403 Forbidden error
        if (err?.response?.status === 403) {
          navigate("/forbidden");
          return;
        }
        toast.error("Error loading data");
      })
      .finally(() => {
        setIsLoading(false);
      });

    // fetch category
    const getRoadmapCategories = async () => {
      try {
        const response = await RoadmapService.getRoadmapCategories();
        console.log("Roadmap Categories:", response.result);
        setRoadmapCategories(response.result || []);
      } catch (error) {
        console.error("Error fetching roadmap categories:", error);
      }
    };
    getRoadmapCategories();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);
  useEffect(() => {
    return () => {
      console.log("URL changed OR component unmounted");
      handleGetRoadmapImage();
    };
  }, [location.pathname]);
  return (
    <UndoRedoContext.Provider
      value={{ undo, redo, canUndo, canRedo, takeSnapshot }}
    >
      <div className="h-screen w-full flex flex-col bg-gray-100">
        <ToastContainer
          position="top-right"
          autoClose={2000}
          hideProgressBar={false}
          newestOnTop={false}
          closeOnClick={false}
          rtl={false}
          pauseOnFocusLoss
          draggable
          pauseOnHover
          theme="light"
          transition={Bounce}
        />
        {isLoading ? (
          <div className="flex-1 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <div className="w-12 h-12 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
              <p className="text-gray-500">Loading roadmap...</p>
            </div>
          </div>
        ) : roadmap ? (
          <>
            <EditorHeader roadmap={roadmap} setRoadmap={setRoadmap} />
            <div className="flex-1 overflow-hidden">
              <Allotment
                key={selectedId ? "withRight" : "noRight"}
                defaultSizes={selectedId ? [200, 70] : [200]}
              >
                {/* MIDDLE PANE - Canvas */}
                <Allotment.Pane className="h-full w-full relative">
                  <div className="h-full w-full bg-white rounded-tl-2xl shadow-inner overflow-hidden">
                    <RoadmapCanvas
                      roadmapId={id || ""}
                      nodes={nodes}
                      edges={edges}
                      setNodes={setNodes}
                      setEdges={setEdges}
                    />
                    <EditorToolbar />
                  </div>
                </Allotment.Pane>

                {/* RIGHT PANEL */}
                {selectedId && (
                  <Allotment.Pane
                    minSize={280}
                    maxSize={400}
                    className="bg-white border-l border-gray-200 shadow-lg"
                  >
                    <RightPanel />
                  </Allotment.Pane>
                )}
              </Allotment>
            </div>
          </>
        ) : (
          <div className="flex-1 flex items-center justify-center">
            <div className="flex flex-col items-center gap-4">
              <p className="text-gray-500">Roadmap not found</p>
            </div>
          </div>
        )}
      </div>
    </UndoRedoContext.Provider>
  );
}

export default EditorRoadmapPage;
