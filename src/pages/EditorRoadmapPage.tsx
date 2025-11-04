import {
  useEdgesState,
  useNodesState,
  type Edge,
  type Node,
} from "@xyflow/react";
import { Allotment } from "allotment";
import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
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
} from "../features/roadmap/utils/convert-data";
import socket from "../socket/socket";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { setPointer, setRoadmapId } from "../store/slices/roadmap/editorSlice";
import type {
  EdgeResponse,
  NodeResponse,
  RoadmapCategory,
  RoadmapResponse,
} from "../types/dto/roadmap.dto";

function EditorRoadmapPage() {
  const { id } = useParams();

  const [nodes, setNodes] = useNodesState<Node>([]);
  const [edges, setEdges] = useEdgesState<Edge>([]);
  const [roadmap, setRoadmap] = useState<RoadmapResponse>();
  const [roadmapCategories, setRoadmapCategories] = useState<RoadmapCategory[]>(
    []
  );

  const dispatch = useAppDispatch();
  const selectedId = useAppSelector(
    (state) => state.roadmap.editor.selectedComponent.id
  );

  // nhận sự kiện cập nhật node từ server
  socket.on("updated_node_roadmap", (res: NodeResponse) => {
    console.log("receive node update: ", res);
    const newNode = convertToTopic(res);
    const newNodes = [...nodes.filter((e) => e.id !== newNode.id), newNode];
    setNodes(newNodes);
  });

  // nhận sự kiện cập nhật edge từ server
  socket.on("updated_edge_roadmap", (res: EdgeResponse) => {
    console.log("receive edge update: ", res);
    const newEdge = convertToEdge(res);
    const newEdges = [...edges.filter((e) => e.id !== newEdge.id), newEdge];
    setEdges(newEdges);
  });

  // nhận sự kiện thay đổi thông tin roadmap
  socket.on(
    "updated_info_roadmap",
    (data: {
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
    }
  );

  useEffect(() => {
    if (!id) return;
    // const handleJoinRoadmap = (id: string) => {
    //   const container = document.querySelector(".react-flow") as HTMLElement;
    //   if (!container) return;
    //   const pointerSvg = createMouse(id, name);
    //   container.appendChild(pointerSvg);

    //   dispatch(addPointer(id));
    // };
    // const handleLeaveRoadmap = (id: string) => {
    //   const pointer = document.querySelector(`svg[data-socket-id="${id}"]`);
    //   if (pointer) {
    //     pointer.remove();
    //     console.log("pointer remove");

    //     dispatch(removePointerById(id));
    //   } else console.log("pointer null");
    // };
    // const handleRoomSockets = ({ sockets }: { sockets: string[] }) => {
    //   dispatch(setPointer(sockets));
    // };

    // socket.on("update_move_mouse_roadmap", handleRoomSockets);

    // socket.on("join_roadmap", handleJoinRoadmap);
    socket.emit("join_roadmap", id);

    socket.on("joined_room_roadmap", (isJointed: boolean) => {
      console.log("Joined room roadmap: ", isJointed);
    });

    // socket.on("leave_roadmap", handleLeaveRoadmap);

    return () => {
      socket.emit("leave_roadmap", id);
      dispatch(setPointer([]));
      // socket.off("join_roadmap", handleJoinRoadmap);
      // socket.off("leave_roadmap", handleLeaveRoadmap);
      // socket.off("room_sockets", handleRoomSockets);
    };
  }, [dispatch, id]);

  // fetch data
  useEffect(() => {
    if (id === undefined) {
      toast.error("URR is invalid");
      return;
    }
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
        toast.error("Error loading data");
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
  }, [id]);

  return (
    <div className="h-screen w-full flex flex-col">
      <ToastContainer
        position="top-right"
        autoClose={3000}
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
      {roadmap && (
        <>
          <EditorHeader roadmap={roadmap} setRoadmap={setRoadmap} />
          <Allotment
            key={selectedId ? "withRight" : "noRight"}
            defaultSizes={selectedId ? [200, 50] : [200]}
          >
            {/* MIDDLE PANE */}
            <Allotment.Pane className="h-full w-full relative">
              <RoadmapCanvas
                roadmapId={id || ""}
                nodes={nodes}
                edges={edges}
                setNodes={setNodes}
                setEdges={setEdges}
              />
              <EditorToolbar />
            </Allotment.Pane>

            {/* RIGHT PANEL */}
            {selectedId && (
              <Allotment.Pane>
                <RightPanel />
              </Allotment.Pane>
            )}
          </Allotment>
        </>
      )}
    </div>
  );
}

export default EditorRoadmapPage;
