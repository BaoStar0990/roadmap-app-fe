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
import { createMouse } from "../socket/mouse-actions";
import socket from "../socket/socket";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import {
  addPointer,
  removePointerById,
  setPointer,
} from "../store/slices/roadmap/editorSlice";
import type {
  EdgeResponse,
  NodeResponse,
  RoadmapResponse,
} from "../types/dto/roadmap.dto";

function EditorRoadmapPage() {
  const { id } = useParams();

  const [nodes, setNodes] = useNodesState<Node>([]);
  const [edges, setEdges] = useEdgesState<Edge>([]);
  const [roadmap, setRoadmap] = useState<RoadmapResponse>();

  const dispatch = useAppDispatch();
  const selectedId = useAppSelector(
    (state) => state.roadmap.editor.selectedComponent.id
  );

  useEffect(() => {
    if (!id) return;

    const handlerNode = (res: NodeResponse) => {
      const newNode = convertToTopic(res);
      const newNodes = nodes.map((n) => (n.id === newNode.id ? newNode : n));
      setNodes(newNodes);
    };

    socket.on("update_node", handlerNode);

    return () => {
      socket.off("update_node", handlerNode);
    };
  }, [id, nodes]);

  useEffect(() => {
    if (!id) return;

    const handlerEdge = (res: EdgeResponse) => {
      const newEdge = convertToEdge(res);
      const newEdges = edges.map((n) => (n.id === newEdge.id ? newEdge : n));
      setEdges(newEdges);
    };

    socket.on("update_edge", handlerEdge);

    return () => {
      socket.off("update_edge", handlerEdge);
    };
  }, [id, edges]);

  useEffect(() => {
    if (!id) return;
    const handleJoinRoadmap = (id: string) => {
      const container = document.querySelector(".react-flow") as HTMLElement;
      if (!container) return;
      const pointerSvg = createMouse(id);
      container.appendChild(pointerSvg);

      dispatch(addPointer(id));
    };
    const handleLeaveRoadmap = (id: string) => {
      const pointer = document.querySelector(`svg[data-socket-id="${id}"]`);
      if (pointer) {
        pointer.remove();
        console.log("pointer remove");

        dispatch(removePointerById(id));
      } else console.log("pointer null");
    };
    const handleRoomSockets = ({ sockets }: { sockets: string[] }) => {
      dispatch(setPointer(sockets));
    };

    socket.on("room_sockets", handleRoomSockets);

    socket.on("join_roadmap", handleJoinRoadmap);
    socket.emit("join_roadmap", id);

    socket.on("leave_roadmap", handleLeaveRoadmap);

    return () => {
      socket.emit("leave_roadmap", id);
      dispatch(setPointer([]));
      socket.off("join_roadmap", handleJoinRoadmap);
      socket.off("leave_roadmap", handleLeaveRoadmap);
      socket.off("room_sockets", handleRoomSockets);
    };
  }, [dispatch, id]);

  // fetch data roadmap
  useEffect(() => {
    if (id === undefined) {
      toast.error("URR is invalid");
      return;
    }
    RoadmapService.getRoadmapById(id)
      .then((res) => {
        const roadmap = res?.result;
        setRoadmap(roadmap);

        setNodes(convertToTopics(roadmap?.nodes || []));
        setEdges(convertToEdges(roadmap?.edges || []));
      })
      .catch((err) => {
        console.log(err);
        toast.error("Error loading data");
      });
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
          <EditorHeader roadmap={roadmap} />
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
