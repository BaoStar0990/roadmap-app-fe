import type { Edge, Node } from "@xyflow/react";
import { useEffect, useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaRegEdit } from "react-icons/fa";
import { FaListCheck } from "react-icons/fa6";
import { IoMdArrowBack } from "react-icons/io";
import {
  IoCloseSharp,
  IoShareSocialOutline,
  IoSparkles,
} from "react-icons/io5";
import { LuDot } from "react-icons/lu";
import { MdFullscreen, MdFullscreenExit } from "react-icons/md";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useNavigate, useParams } from "react-router-dom";
import { toast } from "react-toastify";
import ActionDropdown from "../components/ActionDropdown/ActionDropdown";
import { userService } from "../features/auth/services/user.service";
import RoadmapViewer from "../features/roadmap/RoadmapViewer";
import { RoadmapService } from "../features/roadmap/services/roadmap.service";
import {
  convertToEdges,
  convertToTopics,
} from "../features/roadmap/utils/convert-data";
import { useAppDispatch } from "../store/hooks";
import { setRoadmapId } from "../store/slices/roadmap/viewSlice";
import {
  type NodeTrackingResponse,
  type RoadmapResponse,
} from "../types/dto/roadmap.dto";
import type { UserEmailResponse } from "../types/dto/user.dto";

type StateQuiz = {
  roadmapId: string;
  title: string;
};
function ViewRoadmapPage() {
  const [openAction, setOpenAction] = useState(false);
  const [roadmap, setRoadmap] = useState<RoadmapResponse>();
  const [nodes, setNodes] = useState<Node[]>([]);
  const [edges, setEdges] = useState<Edge[]>([]);
  const [nodeTracking, setNodeTracking] = useState<NodeTrackingResponse[]>();
  const [stateQuiz, setStateQuiz] = useState<StateQuiz>();
  const [ownerInfo, setOwnerInfo] = useState<UserEmailResponse>();
  const [showSummary, setShowSummary] = useState(false);
  const [summaryContent, setSummaryContent] = useState<string>("");
  const [isLoadingSummary, setIsLoadingSummary] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [showContent, setShowContent] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDescriptionExpanded, setIsDescriptionExpanded] = useState(false);
  const [focusStartTime, setFocusStartTime] = useState<number | null>(null);
  const [focusElapsed, setFocusElapsed] = useState(0);
  const [showFocusSummary, setShowFocusSummary] = useState(false);
  const [finalFocusTime, setFinalFocusTime] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  // Handle delete roadmap
  const handleDeleteRoadmap = async () => {
    if (!id) return;

    setIsDeleting(true);
    try {
      await RoadmapService.deleteRoadmap(id);
      toast.success("Đã xóa roadmap thành công!");
      setShowDeleteModal(false);
      navigate("/dashboard");
    } catch (error) {
      console.error("Error deleting roadmap:", error);
      toast.error("Có lỗi xảy ra khi xóa roadmap");
    } finally {
      setIsDeleting(false);
    }
  };

  // ds các action trong dropdown for owner
  const dropdownOwnerItems = [
    {
      icon: <FaRegEdit className="w-[14px] h-[14px]" />,
      label: "Edit",
      to: id ? `/roadmap/edt/${id}` : undefined,
      onClick: () => setOpenAction(false),
    },
    {
      icon: <FaListCheck className="w-[14px] h-[14px]" />,
      label: "Quiz choice",
      to: id ? `/roadmap/${id}/quiz` : undefined,
      state: stateQuiz,
      onClick: () => setOpenAction(false),
    },
    {
      icon: <RiDeleteBin6Line className="w-[14px] h-[14px]" />,
      label: "Delete",
      onClick: () => {
        setOpenAction(false);
        setShowDeleteModal(true);
      },
    },
  ];

  // ds các action trong dropdown for user has edit role
  const dropdownEditSharingItems = [
    {
      icon: <FaRegEdit className="w-[14px] h-[14px]" />,
      label: "Edit",
      to: id ? `/roadmap/edt/${id}` : undefined,
      onClick: () => setOpenAction(false),
    },
    {
      icon: <FaListCheck className="w-[14px] h-[14px]" />,
      label: "Quiz choice",
      to: id ? `/roadmap/${id}/quiz` : undefined,
      state: stateQuiz,
      onClick: () => setOpenAction(false),
    },
  ];
  // ds các action trong dropdown for user hasn't edit role
  const dropdownViewSharingItems = [
    {
      icon: <FaListCheck className="w-[14px] h-[14px]" />,
      label: "Quiz choice",
      to: id ? `/roadmap/${id}/quiz` : undefined,
      state: stateQuiz,
      onClick: () => setOpenAction(false),
    },
  ];

  // Focus timer effect
  useEffect(() => {
    if (isFullscreen) {
      setFocusStartTime(Date.now());
      setFocusElapsed(0);
    } else {
      setFocusStartTime(null);
    }
  }, [isFullscreen]);

  useEffect(() => {
    if (!isFullscreen || !focusStartTime) return;

    const interval = setInterval(() => {
      setFocusElapsed(Math.floor((Date.now() - focusStartTime) / 1000));
    }, 1000);

    return () => clearInterval(interval);
  }, [isFullscreen, focusStartTime]);

  const formatFocusTime = (seconds: number) => {
    const hrs = Math.floor(seconds / 3600);
    const mins = Math.floor((seconds % 3600) / 60);
    const secs = seconds % 60;
    if (hrs > 0) {
      return `${hrs}:${mins.toString().padStart(2, "0")}:${secs
        .toString()
        .padStart(2, "0")}`;
    }
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const fetchOwnerInfo = async (roadmap: RoadmapResponse) => {
    try {
      const res = await userService.getEmailsOfUser(undefined, roadmap.ownerId);
      setOwnerInfo(res.result?.data.at(0));
    } catch (err) {
      console.error(err);
    }
  };

  // Function to refresh tracking data
  const refreshTracking = async () => {
    try {
      const res = await RoadmapService.getTracking(id || "");
      if (res.result?.nodeTrackingStatus) {
        setNodeTracking(res.result?.nodeTrackingStatus);

        // Update nodes with new tracking status
        setNodes((prevNodes) =>
          prevNodes.map((node) => {
            const tracking = res.result?.nodeTrackingStatus.find(
              (t) => t.nodeId === node.id
            );
            if (tracking) {
              return {
                ...node,
                data: {
                  ...node.data,
                  trackingStatus: tracking.trackingStatus,
                },
              };
            }
            return node;
          })
        );
      }
    } catch (err) {
      console.error(err);
    }
  };

  const handleSummarize = async () => {
    setShowSummary(true);
    setIsLoadingSummary(true);

    try {
      // TODO: Integrate with actual AI summarize API
      // Tạo summary từ nodes của roadmap
      const nodeNames = nodes
        .map((node: Node) => node.data?.label || "")
        .filter(Boolean);

      // Simulate API call
      await new Promise((resolve) => setTimeout(resolve, 1500));

      const mockSummary = `## Tóm tắt Roadmap: ${roadmap?.name}

### Tổng quan
${roadmap?.description || "Không có mô tả"}

### Các chủ đề chính (${nodeNames.length} topics)
${nodeNames.map((name, index) => `${index + 1}. **${name}**`).join("\n")}

### Tiến độ học tập
- ✅ Hoàn thành: ${
        nodeTracking?.filter((n) => n.trackingStatus === "DONE").length || 0
      } topics
- 🔄 Đang học: ${
        nodeTracking?.filter((n) => n.trackingStatus === "IN_PROGRESS")
          .length || 0
      } topics
- ⏭️ Bỏ qua: ${
        nodeTracking?.filter((n) => n.trackingStatus === "SKIP").length || 0
      } topics

### Gợi ý
Hãy bắt đầu từ các topic cơ bản và tiến dần đến các topic nâng cao. Đảm bảo hoàn thành các prerequisite trước khi chuyển sang topic tiếp theo.`;

      setSummaryContent(mockSummary);
    } catch (error) {
      console.error("Error summarizing:", error);
      setSummaryContent("Có lỗi xảy ra khi tạo tóm tắt. Vui lòng thử lại.");
    } finally {
      setIsLoadingSummary(false);
    }
  };

  useEffect(() => {
    // get data roadmap
    setIsLoading(true);
    RoadmapService.getRoadmapById(id || "")
      .then((res) => {
        if (!res?.result) return;

        setRoadmap(res?.result);
        setNodes(convertToTopics(res?.result?.nodes || []));
        setEdges(convertToEdges(res?.result?.edges || []));
        dispatch(setRoadmapId(id));
        setStateQuiz({
          roadmapId: res.result?.id || "",
          title: res.result?.name || "",
        });

        fetchOwnerInfo(res?.result);

        // Delay để hiển thị animation
        setTimeout(() => {
          setIsLoading(false);
          setTimeout(() => setShowContent(true), 100);
        }, 800);
      })
      .catch((err) => {
        console.log(err);
        // Check for 403 Forbidden error
        if (err?.response?.status === 403) {
          navigate("/forbidden");
          return;
        }
        setIsLoading(false);
      });
    // get node tracking
    RoadmapService.getTracking(id || "").then((res) => {
      console.log(res.result);
      if (res.result?.nodeTrackingStatus)
        setNodeTracking(res.result?.nodeTrackingStatus);
    });
  }, []);

  // Sync tracking status into nodes when nodeTracking changes
  useEffect(() => {
    if (nodeTracking && nodeTracking.length > 0 && nodes.length > 0) {
      setNodes((prevNodes) =>
        prevNodes.map((node) => {
          const tracking = nodeTracking.find((t) => t.nodeId === node.id);
          if (
            tracking &&
            node.data?.trackingStatus !== tracking.trackingStatus
          ) {
            return {
              ...node,
              data: {
                ...node.data,
                trackingStatus: tracking.trackingStatus,
              },
            };
          }
          return node;
        })
      );
    }
  }, [nodeTracking]);

  useEffect(() => {
    console.log("nodes change", nodes);
  }, [nodes]);

  // Handle ESC key to exit fullscreen
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isFullscreen) {
        setIsFullscreen(false);
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isFullscreen]);

  // Loading Screen
  if (isLoading) {
    return (
      <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white flex items-center justify-center">
        <div className="flex flex-col items-center gap-6">
          {/* Animated Logo/Icon */}
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center animate-pulse">
              <svg
                className="w-10 h-10 text-white"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                />
              </svg>
            </div>
            {/* Orbiting dots */}
            <div
              className="absolute inset-0 animate-spin"
              style={{ animationDuration: "3s" }}
            >
              <div className="absolute -top-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-purple-400 rounded-full"></div>
            </div>
            <div
              className="absolute inset-0 animate-spin"
              style={{ animationDuration: "3s", animationDelay: "1s" }}
            >
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-3 h-3 bg-blue-400 rounded-full"></div>
            </div>
            <div
              className="absolute inset-0 animate-spin"
              style={{ animationDuration: "3s", animationDelay: "2s" }}
            >
              <div className="absolute top-1/2 -right-2 -translate-y-1/2 w-3 h-3 bg-cyan-400 rounded-full"></div>
            </div>
          </div>

          {/* Loading text */}
          <div className="text-center">
            <h2 className="text-xl font-semibold text-gray-800 mb-2">
              Loading Roadmap
            </h2>
            <p className="text-gray-500 text-sm">
              Please wait while we prepare your learning path...
            </p>
          </div>

          {/* Progress bar */}
          <div className="w-64 h-1.5 bg-gray-200 rounded-full overflow-hidden">
            <div className="h-full bg-gradient-to-r from-purple-500 to-blue-500 rounded-full animate-loading-bar"></div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
      {openAction && (
        <div
          className="fixed inset-0 z-40"
          onClick={() => setOpenAction(false)}
        ></div>
      )}

      {/* Header Section */}
      <div
        className={`bg-white shadow-sm border-b border-gray-100 transition-all duration-700 relative z-60 ${
          showContent ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4"
        }`}
      >
        <div className="max-w-4xl mx-auto px-6 py-6">
          <div className="flex flex-col gap-3">
            {/* Top Row: Author + Progress */}
            <div
              className={`flex items-center justify-between transition-all duration-500 delay-100 ${
                showContent
                  ? "opacity-100 translate-x-0"
                  : "opacity-0 -translate-x-4"
              }`}
            >
              {/* Author */}
              <div className="flex items-center gap-2 text-sm text-gray-500">
                <div className="w-8 h-8 rounded-full bg-gradient-to-r from-purple-400 to-blue-400 flex items-center justify-center text-white font-medium text-xs">
                  {ownerInfo?.name?.charAt(0)?.toUpperCase() || "U"}
                </div>
                <span>
                  Created by{" "}
                  <span className="font-medium text-gray-700">
                    {ownerInfo?.name}
                  </span>
                </span>
              </div>

              {/* Progress Stats */}
              <div className="flex flex-row items-center gap-2 text-sm">
                <div className="bg-green-100 text-green-700 font-semibold rounded-lg px-3 py-1">
                  {Math.round(
                    ((nodeTracking
                      ? nodeTracking.filter((n) => n.trackingStatus === "DONE")
                          .length
                      : 0) /
                      (nodeTracking ? nodeTracking.length : 1)) *
                      10000
                  ) / 100}
                  % DONE
                </div>
                <LuDot className="text-gray-300 hidden sm:block" />
                <div className="text-gray-600 hidden sm:block">
                  <span className="font-semibold text-green-600">
                    {
                      nodeTracking?.filter((n) => n.trackingStatus === "DONE")
                        .length
                    }
                  </span>{" "}
                  Completed
                </div>
                <LuDot className="text-gray-300 hidden md:block" />
                <div className="text-gray-600 hidden md:block">
                  <span className="font-semibold text-yellow-600">
                    {
                      nodeTracking?.filter(
                        (n) => n.trackingStatus === "IN_PROGRESS"
                      ).length
                    }
                  </span>{" "}
                  In progress
                </div>
                <LuDot className="text-gray-300 hidden md:block" />
                <div className="text-gray-600 hidden md:block">
                  <span className="font-semibold text-gray-500">
                    {
                      nodeTracking?.filter((n) => n.trackingStatus === "SKIP")
                        .length
                    }
                  </span>{" "}
                  Skip
                </div>
                <LuDot className="text-gray-300 hidden lg:block" />
                <div className="text-gray-600 hidden lg:block">
                  <span className="font-semibold">{nodeTracking?.length}</span>{" "}
                  Total
                </div>
              </div>
            </div>

            {/* Title */}
            <h1
              className={`text-2xl md:text-3xl font-bold text-gray-900 leading-tight transition-all duration-500 delay-200 ${
                showContent
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              {roadmap?.name}
            </h1>

            {/* Description */}
            {roadmap?.description && (
              <div
                className={`transition-all duration-500 delay-300 ${
                  showContent
                    ? "opacity-100 translate-y-0"
                    : "opacity-0 translate-y-4"
                }`}
              >
                <p
                  className={`text-gray-500 text-sm leading-relaxed max-w-3xl transition-all duration-300 ${
                    !isDescriptionExpanded ? "line-clamp-2" : ""
                  }`}
                >
                  {roadmap?.description}
                </p>
                {roadmap?.description.length > 150 && (
                  <button
                    onClick={() =>
                      setIsDescriptionExpanded(!isDescriptionExpanded)
                    }
                    className="text-purple-500 hover:text-purple-600 text-xs font-medium mt-1 transition-colors duration-200 flex items-center gap-1"
                  >
                    {isDescriptionExpanded ? (
                      <>
                        <span>Thu gọn</span>
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M5 15l7-7 7 7"
                          />
                        </svg>
                      </>
                    ) : (
                      <>
                        <span>Xem thêm</span>
                        <svg
                          className="w-3 h-3"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M19 9l-7 7-7-7"
                          />
                        </svg>
                      </>
                    )}
                  </button>
                )}
              </div>
            )}

            {/* Action Buttons */}
            <div
              className={`flex flex-row justify-between items-center mt-1 transition-all duration-500 delay-400 ${
                showContent
                  ? "opacity-100 translate-y-0"
                  : "opacity-0 translate-y-4"
              }`}
            >
              <div className="flex flex-row gap-2">
                <button
                  onClick={() => navigate("/dashboard")}
                  className="flex items-center gap-2 px-4 py-2 bg-gray-100 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-200 transition-all duration-200 border border-gray-200"
                >
                  <IoMdArrowBack className="w-4 h-4" />
                  Back
                </button>
                <button className="flex items-center gap-2 px-4 py-2 bg-amber-400 text-amber-900 text-sm font-medium rounded-xl hover:bg-amber-500 transition-all duration-200 shadow-sm hover:shadow-md">
                  <IoShareSocialOutline className="w-4 h-4" />
                  Share
                </button>
                <button
                  onClick={handleSummarize}
                  className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm font-medium rounded-xl hover:from-purple-600 hover:to-blue-600 transition-all duration-200 shadow-md hover:shadow-lg"
                >
                  <IoSparkles className="w-4 h-4" />
                  Summarize
                </button>
              </div>
              {roadmap?.permission === "OWNER" ? (
                <div className="relative z-50">
                  <button
                    onClick={() => setOpenAction(true)}
                    className="flex items-center gap-2 px-3 py-2 bg-white text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50 transition-all duration-200 border border-gray-200"
                  >
                    <BsThreeDotsVertical className="w-4 h-4" />
                    Actions
                  </button>
                  <ActionDropdown
                    isOpen={openAction}
                    items={dropdownOwnerItems}
                  />
                </div>
              ) : roadmap?.permission === "VIEW" ? (
                <div className="relative z-50">
                  <button
                    onClick={() => setOpenAction(true)}
                    className="flex items-center gap-2 px-3 py-2 bg-white text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50 transition-all duration-200 border border-gray-200"
                  >
                    <BsThreeDotsVertical className="w-4 h-4" />
                    Actions
                  </button>
                  <ActionDropdown
                    isOpen={openAction}
                    items={dropdownViewSharingItems}
                  />
                </div>
              ) : (
                roadmap?.permission === "EDIT" && (
                  <div className="relative z-50">
                    <button
                      onClick={() => setOpenAction(true)}
                      className="flex items-center gap-2 px-3 py-2 bg-white text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-50 transition-all duration-200 border border-gray-200"
                    >
                      <BsThreeDotsVertical className="w-4 h-4" />
                      Actions
                    </button>
                    <ActionDropdown
                      isOpen={openAction}
                      items={dropdownEditSharingItems}
                    />
                  </div>
                )
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Roadmap Viewer */}
      <div
        className={`${
          isFullscreen
            ? "fixed inset-0 z-[100] bg-white"
            : "relative h-[800px] bg-gray-50"
        } transition-all duration-300 ${
          !isFullscreen && showContent
            ? "opacity-100 scale-100"
            : !isFullscreen
            ? "opacity-0 scale-95"
            : ""
        }`}
      >
        {/* Fullscreen Header */}
        {isFullscreen && (
          <div className="absolute top-0 left-0 right-0 z-10 bg-gradient-to-b from-white via-white/95 to-transparent p-4 border-b border-gray-100">
            <div className="max-w-7xl mx-auto flex items-center justify-between">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg">
                  <svg
                    className="w-5 h-5 text-white"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                    />
                  </svg>
                </div>
                <div>
                  <h2 className="text-gray-800 font-semibold text-lg">
                    {roadmap?.name}
                  </h2>
                  <p className="text-gray-500 text-sm">
                    Focus Mode - Press ESC to exit
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                {/* Focus Timer */}
                <div className="flex items-center gap-2 bg-gradient-to-r from-purple-100 to-blue-100 rounded-xl px-4 py-2 border border-purple-200">
                  <div className="w-2 h-2 rounded-full bg-purple-500 animate-pulse"></div>
                  <span className="text-purple-700 text-sm font-mono font-semibold">
                    {formatFocusTime(focusElapsed)}
                  </span>
                  <span className="text-purple-500 text-xs hidden sm:inline">
                    focused
                  </span>
                </div>
                {/* Progress indicator */}
                <div className="hidden md:flex items-center gap-2 bg-gray-100 rounded-xl px-4 py-2">
                  <div className="w-2 h-2 rounded-full bg-green-500"></div>
                  <span className="text-gray-700 text-sm font-medium">
                    {Math.round(
                      ((nodeTracking?.filter((n) => n.trackingStatus === "DONE")
                        .length || 0) /
                        (nodeTracking?.length || 1)) *
                        100
                    )}
                    % Complete
                  </span>
                </div>
                <button
                  onClick={() => {
                    setFinalFocusTime(focusElapsed);
                    setShowFocusSummary(true);
                  }}
                  className="flex items-center gap-2 px-4 py-2.5 bg-gray-100 text-gray-700 text-sm font-medium rounded-xl hover:bg-gray-200 transition-all duration-200 border border-gray-200"
                >
                  <MdFullscreenExit className="w-5 h-5" />
                  <span className="hidden sm:inline">Exit</span>
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Normal mode toggle button */}
        {!isFullscreen && (
          <button
            onClick={() => setIsFullscreen(true)}
            className="absolute top-4 right-4 z-10 flex items-center gap-2 px-3 py-2 bg-white/90 backdrop-blur-sm text-gray-700 text-sm font-medium rounded-xl hover:bg-white hover:shadow-lg transition-all duration-200 border border-gray-200 group"
          >
            <MdFullscreen className="w-5 h-5 group-hover:scale-110 transition-transform" />
            <span className="hidden sm:inline">Focus Mode</span>
          </button>
        )}

        {/* Roadmap Content */}
        <div className={`${isFullscreen ? "h-full pt-20" : "h-full"}`}>
          <RoadmapViewer
            nodes={nodes}
            edges={edges}
            onTrackingChange={refreshTracking}
          />
        </div>
      </div>

      {/* Focus Summary Modal */}
      {showFocusSummary && (
        <div className="fixed inset-0 bg-black/50 z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md overflow-hidden animate-in zoom-in-95 duration-200">
            {/* Header */}
            <div className="bg-gradient-to-r from-purple-500 to-blue-500 px-6 py-8 text-center">
              <div className="w-16 h-16 mx-auto mb-4 bg-white/20 backdrop-blur rounded-full flex items-center justify-center">
                <svg
                  className="w-8 h-8 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <h2 className="text-white font-bold text-xl mb-1">
                Tạm dừng phiên tập trung
              </h2>
              <p className="text-white/80 text-sm">
                Bạn muốn tiếp tục hay kết thúc?
              </p>
            </div>

            {/* Content */}
            <div className="px-6 py-6">
              <div className="text-center mb-6">
                <p className="text-gray-500 text-sm mb-2">
                  Thời gian đã tập trung
                </p>
                <p className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-blue-600">
                  {formatFocusTime(finalFocusTime)}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 mb-6">
                <div className="bg-green-50 rounded-xl p-3 text-center border border-green-100">
                  <p className="text-2xl font-bold text-green-600">
                    {nodeTracking?.filter((n) => n.trackingStatus === "DONE")
                      .length || 0}
                  </p>
                  <p className="text-xs text-green-600">Đã hoàn thành</p>
                </div>
                <div className="bg-blue-50 rounded-xl p-3 text-center border border-blue-100">
                  <p className="text-2xl font-bold text-blue-600">
                    {Math.round(
                      ((nodeTracking?.filter((n) => n.trackingStatus === "DONE")
                        .length || 0) /
                        (nodeTracking?.length || 1)) *
                        100
                    )}
                    %
                  </p>
                  <p className="text-xs text-blue-600">Tiến độ</p>
                </div>
              </div>

              {finalFocusTime >= 1500 && (
                <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 mb-4 text-center">
                  <span className="text-lg">🎉</span>
                  <p className="text-amber-700 text-sm font-medium">
                    Xuất sắc! Bạn đã tập trung hơn 25 phút!
                  </p>
                </div>
              )}
            </div>

            {/* Footer - Two buttons */}
            <div className="px-6 pb-6 flex flex-col gap-3">
              <button
                onClick={() => {
                  setShowFocusSummary(false);
                  // Continue focus mode - don't close fullscreen
                }}
                className="w-full py-3 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium rounded-xl hover:from-purple-600 hover:to-blue-600 transition-all duration-200 shadow-lg shadow-purple-500/30"
              >
                Tiếp tục tập trung
              </button>
              <button
                onClick={() => {
                  setShowFocusSummary(false);
                  setIsFullscreen(false);
                }}
                className="w-full py-3 bg-gray-100 text-gray-700 font-medium rounded-xl hover:bg-gray-200 transition-all duration-200 border border-gray-200"
              >
                Rời đi
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Summary Modal */}
      {showSummary && (
        <div className="fixed inset-0 bg-black/50 z-[200] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[80vh] flex flex-col overflow-hidden">
            {/* Header */}
            <div className="flex items-center justify-between px-6 py-4 bg-gradient-to-r from-purple-500 to-blue-500">
              <div className="flex items-center gap-2">
                <IoSparkles className="w-5 h-5 text-white" />
                <span className="text-white font-semibold text-lg">
                  AI Summary
                </span>
              </div>
              <button
                onClick={() => setShowSummary(false)}
                className="p-1.5 rounded-full hover:bg-white/20 transition-colors"
              >
                <IoCloseSharp className="w-5 h-5 text-white" />
              </button>
            </div>

            {/* Content */}
            <div className="flex-1 overflow-y-auto p-6">
              {isLoadingSummary ? (
                <div className="flex flex-col items-center justify-center py-12 gap-6">
                  {/* Magic sparkles animation */}
                  <div className="relative w-16 h-16">
                    <div className="absolute inset-0 flex items-center justify-center">
                      <IoSparkles className="w-8 h-8 text-purple-500 animate-pulse" />
                    </div>
                    <div className="absolute top-0 left-1/2 -translate-x-1/2">
                      <div
                        className="w-2 h-2 bg-purple-400 rounded-full animate-ping"
                        style={{ animationDelay: "0s" }}
                      />
                    </div>
                    <div className="absolute top-1/4 right-0">
                      <div
                        className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-ping"
                        style={{ animationDelay: "0.2s" }}
                      />
                    </div>
                    <div className="absolute bottom-1/4 right-1">
                      <div
                        className="w-2 h-2 bg-purple-300 rounded-full animate-ping"
                        style={{ animationDelay: "0.4s" }}
                      />
                    </div>
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2">
                      <div
                        className="w-1.5 h-1.5 bg-blue-300 rounded-full animate-ping"
                        style={{ animationDelay: "0.6s" }}
                      />
                    </div>
                    <div className="absolute bottom-1/4 left-1">
                      <div
                        className="w-2 h-2 bg-purple-400 rounded-full animate-ping"
                        style={{ animationDelay: "0.8s" }}
                      />
                    </div>
                    <div className="absolute top-1/4 left-0">
                      <div
                        className="w-1.5 h-1.5 bg-blue-400 rounded-full animate-ping"
                        style={{ animationDelay: "1s" }}
                      />
                    </div>
                  </div>
                  <div className="text-center">
                    <p className="text-transparent bg-clip-text bg-gradient-to-r from-purple-500 to-blue-500 font-medium text-lg animate-pulse">
                      ✨ AI đang tạo tóm tắt...
                    </p>
                    <p className="text-gray-400 text-sm mt-1">
                      Vui lòng đợi trong giây lát
                    </p>
                  </div>
                </div>
              ) : (
                <div className="prose prose-sm max-w-none">
                  {summaryContent.split("\n").map((line, index) => {
                    if (line.startsWith("## ")) {
                      return (
                        <h2
                          key={index}
                          className="text-xl font-bold text-gray-800 mb-3"
                        >
                          {line.replace("## ", "")}
                        </h2>
                      );
                    }
                    if (line.startsWith("### ")) {
                      return (
                        <h3
                          key={index}
                          className="text-lg font-semibold text-gray-700 mt-4 mb-2"
                        >
                          {line.replace("### ", "")}
                        </h3>
                      );
                    }
                    if (line.startsWith("- ")) {
                      return (
                        <p key={index} className="text-gray-600 ml-4 my-1">
                          {line}
                        </p>
                      );
                    }
                    if (line.match(/^\d+\./)) {
                      const parts = line.split("**");
                      return (
                        <p key={index} className="text-gray-600 ml-4 my-1">
                          {parts.map((part, i) =>
                            i % 2 === 1 ? <strong key={i}>{part}</strong> : part
                          )}
                        </p>
                      );
                    }
                    if (line.trim() === "") {
                      return <br key={index} />;
                    }
                    return (
                      <p key={index} className="text-gray-600 my-1">
                        {line}
                      </p>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
              <button
                onClick={() => setShowSummary(false)}
                className="w-full py-2.5 bg-gradient-to-r from-purple-500 to-blue-500 text-white font-medium rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-200"
              >
                Đóng
              </button>
            </div>
          </div>
        </div>
      )}
      {/* Delete Confirmation Modal */}
      {showDeleteModal && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center">
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            onClick={() => !isDeleting && setShowDeleteModal(false)}
          />

          {/* Modal */}
          <div className="relative bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden animate-scale-in">
            {/* Header */}
            <div className="bg-gradient-to-r from-red-500 to-rose-500 px-6 py-5">
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                  <RiDeleteBin6Line className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h2 className="text-white text-xl font-bold">Xóa Roadmap</h2>
                  <p className="text-white/80 text-sm">
                    Hành động này không thể hoàn tác
                  </p>
                </div>
              </div>
            </div>

            {/* Content */}
            <div className="p-6">
              <div className="flex items-start gap-4 p-4 bg-red-50 rounded-xl border border-red-100">
                <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center flex-shrink-0">
                  <IoCloseSharp className="w-5 h-5 text-red-600" />
                </div>
                <div>
                  <p className="text-gray-800 font-medium mb-1">
                    Bạn có chắc chắn muốn xóa roadmap này?
                  </p>
                  <p className="text-gray-600 text-sm">
                    Roadmap{" "}
                    <span className="font-semibold text-gray-800">
                      "{roadmap?.name}"
                    </span>{" "}
                    sẽ bị xóa vĩnh viễn cùng với tất cả nội dung và tiến độ học
                    tập.
                  </p>
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-3">
              <button
                onClick={() => setShowDeleteModal(false)}
                disabled={isDeleting}
                className="px-5 py-2.5 rounded-xl text-gray-600 hover:bg-gray-200 transition-colors font-medium disabled:opacity-50"
              >
                Hủy
              </button>
              <button
                onClick={handleDeleteRoadmap}
                disabled={isDeleting}
                className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-500 to-rose-500 text-white font-semibold hover:from-red-600 hover:to-rose-600 transition-all shadow-lg shadow-red-500/25 hover:shadow-red-500/40 flex items-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {isDeleting ? (
                  <>
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                    <span>Đang xóa...</span>
                  </>
                ) : (
                  <>
                    <RiDeleteBin6Line className="w-4 h-4" />
                    <span>Xóa Roadmap</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ViewRoadmapPage;
