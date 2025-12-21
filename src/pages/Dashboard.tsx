import { yupResolver } from "@hookform/resolvers/yup";
import { AxiosError } from "axios";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import {
  FaCirclePlus,
  FaUsers,
  FaRoad,
  FaBookOpen,
  FaChartLine,
} from "react-icons/fa6";
import {
  IoCloseSharp,
  IoSearch,
  IoSparkles,
  IoTime,
  IoFolder,
} from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { Bounce, toast, ToastContainer } from "react-toastify";
import * as yup from "yup";
import FloatingSelect from "../components/FloatingSelect/FloatingSelect";
import StandardInput from "../components/StandardInput/StandardInput";
import AIGenerateRoadmapModal from "../components/AIGenerateRoadmap/AIGenerateRoadmapModal";
import AIRoadmapPreview from "../components/AIGenerateRoadmap/AIRoadmapPreview";
import { userService } from "../features/auth/services/user.service";
import { RoadmapService } from "../features/roadmap/services/roadmap.service";
import { RxTrackNext, RxTrackPrevious } from "react-icons/rx";
import { HiOutlineSparkles } from "react-icons/hi2";

import type {
  CreateRoadmapRequest,
  RoadmapCategory,
  RoadmapResponse,
} from "../types/dto/roadmap.dto";
import type { UserEmailResponse } from "../types/dto/user.dto";
import type { AIGeneratedRoadmapResponse } from "../types/dto/ai.dto";
import { StorageKeys } from "../constants/storage-key";
import { USER_ROLES } from "../constants/app-config";

function Dashboard() {
  // data lists
  const [yourCustomRoadmap, setYourCustomRoadmap] = useState<RoadmapResponse[]>(
    []
  );
  const [yourSharedRoadmap, setYourSharedRoadmap] = useState<RoadmapResponse[]>(
    []
  );

  const [emails, setEmails] = useState<
    Record<string, UserEmailResponse | null>
  >({});

  const [showCreateForm, setShowCreateForm] = useState(false);
  const [showAIGenerateModal, setShowAIGenerateModal] = useState(false);
  const [aiGeneratedRoadmap, setAiGeneratedRoadmap] =
    useState<AIGeneratedRoadmapResponse | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  // Pagination state for My Roadmaps
  const [myPage, setMyPage] = useState<number>(1);
  const mySize = 6;
  const [myTotalPages, setMyTotalPages] = useState<number>(1);
  const [myTotalElements, setMyTotalElements] = useState<number | null>(null);
  const [searchMy, setSearchMy] = useState<string>("");

  // Pagination state for Shared With Me
  const [sharedPage, setSharedPage] = useState<number>(1);
  const sharedSize = 6;
  const [sharedTotalPages, setSharedTotalPages] = useState<number>(1);
  const [sharedTotalElements, setSharedTotalElements] = useState<number | null>(
    null
  );
  const [searchShared, setSearchShared] = useState<string>("");

  const myInforString = localStorage.getItem(StorageKeys.PROFILE);
  const myInforData = myInforString ? JSON.parse(myInforString) : null;
  const myInfor: UserEmailResponse | null = myInforData
    ? {
        userId: myInforData.id,
        email: myInforData.email,
        name: myInforData.firstName + " " + myInforData.lastName,
        avatar: myInforData.avatar,
      }
    : null;

  // read pagination
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const extractPagination = (response: any, pageSize: number) => {
    const meta = response?.result;
    let totalPages: number | undefined = undefined;
    let totalElements: number | null = null;
    if (meta) {
      if (typeof meta.totalPages === "number") totalPages = meta.totalPages;
      if (typeof meta.totalElements === "number")
        totalElements = meta.totalElements;
    }
    if (
      totalPages === undefined &&
      typeof response?.result?.total === "number"
    ) {
      totalElements = response.result.total;
      totalPages = Math.max(1, Math.ceil(totalElements ?? 0 / pageSize));
    }

    if (totalPages === undefined) {
      totalPages = 1;
    }

    return { totalPages, totalElements };
  };

  // fetch emails for a list of roadmaps
  const fetchEmailsForRoadmaps = useCallback(
    async (roadmaps: RoadmapResponse[]) => {
      try {
        const entries = await Promise.all(
          roadmaps.map(async (r) => {
            if (Object.prototype.hasOwnProperty.call(emails, r.id)) {
              return [r.id, emails[r.id]] as const;
            }
            try {
              const res = await userService.getEmailsOfUser(
                undefined,
                r.ownerId
              );
              return [r.id, res.result?.data?.at(0) ?? null] as const;
            } catch (err) {
              console.error("Error fetching email for roadmap", r.id, err);
              return [r.id, null] as const;
            }
          })
        );
        const map = Object.fromEntries(entries);
        setEmails((prev) => ({ ...prev, ...map }));
      } catch (err) {
        console.error("Error in fetchEmailsForRoadmaps", err);
      }
    },
    [emails]
  );

  // fetch my roadmaps
  const fetchMyRoadmaps = useCallback(
    async (pageToFetch = myPage, sizeToFetch = mySize, search = searchMy) => {
      try {
        setIsLoading(true);
        const response = await RoadmapService.getMyRoadmap({
          size: sizeToFetch,
          page: pageToFetch,
          search,
        });

        const data: RoadmapResponse[] = response?.result?.data ?? [];
        const { totalPages, totalElements } = extractPagination(
          response,
          sizeToFetch
        );

        setYourCustomRoadmap(data);
        setMyTotalPages(totalPages ?? 1);
        setMyTotalElements(totalElements ?? null);

        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching my roadmap:", error);
        setIsLoading(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [myPage, searchMy]
  );

  // fetch shared roadmaps
  const fetchSharedRoadmaps = useCallback(
    async (
      pageToFetch = sharedPage,
      sizeToFetch = sharedSize,
      search = searchShared
    ) => {
      try {
        setIsLoading(true);
        const response = await RoadmapService.getAccessibleRoadmaps({
          size: sizeToFetch,
          page: pageToFetch,
          search,
        });

        const data: RoadmapResponse[] = response?.result?.data ?? [];
        const { totalPages, totalElements } = extractPagination(
          response,
          sizeToFetch
        );

        setYourSharedRoadmap(data);
        setSharedTotalPages(totalPages ?? 1);
        setSharedTotalElements(totalElements ?? null);

        // fetch emails
        if (data.length > 0) await fetchEmailsForRoadmaps(data);

        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching shared roadmap:", error);
        setIsLoading(false);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sharedPage, searchShared]
  );

  // initial load
  useEffect(() => {
    fetchMyRoadmaps(1, mySize);
    fetchSharedRoadmaps(1, sharedSize);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // refetch when page/size changes
  useEffect(() => {
    fetchMyRoadmaps(myPage, mySize);
  }, [myPage, fetchMyRoadmaps]);

  useEffect(() => {
    fetchSharedRoadmaps(sharedPage, sharedSize);
  }, [sharedPage, fetchSharedRoadmaps]);

  // page jump
  const goMyPrev = () => setMyPage((p) => Math.max(1, p - 1));
  const goMyNext = () => setMyPage((p) => Math.min(myTotalPages, p + 1));
  const goSharedPrev = () => setSharedPage((p) => Math.max(1, p - 1));
  const goSharedNext = () =>
    setSharedPage((p) => Math.min(sharedTotalPages, p + 1));

  return (
    <div>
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

      {/* create roadmap form */}
      {showCreateForm && (
        <>
          <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[120]">
            <CreateRoadmapForm setOpen={setShowCreateForm} />
          </div>
          <div className="absolute top-0 left-0 h-full w-full bg-black opacity-49 z-[119]"></div>
        </>
      )}

      {/* AI Generate Roadmap Modal */}
      <AIGenerateRoadmapModal
        isOpen={showAIGenerateModal}
        onClose={() => setShowAIGenerateModal(false)}
        onGenerated={(roadmap: AIGeneratedRoadmapResponse) => {
          console.log("Generated roadmap:", roadmap);
          setAiGeneratedRoadmap(roadmap);
        }}
      />

      {/* AI Roadmap Preview */}
      {aiGeneratedRoadmap && (
        <AIRoadmapPreview
          roadmap={aiGeneratedRoadmap}
          onClose={() => setAiGeneratedRoadmap(null)}
          onSave={(roadmap) => {
            // TODO: Call API to save the roadmap
            console.log("Saving roadmap:", roadmap);
            toast.success("Roadmap đã được lưu thành công!");
            setAiGeneratedRoadmap(null);
            // After saving, you can navigate to the editor
            // navigate(`/roadmap/edt/${savedRoadmapId}`);
          }}
        />
      )}

      <div className="absolute inset-0 bg-[#0F1415] m-3 z-0 h-[564px] rounded-b-[32px] ml-10 mr-10">
        <div className="relative overflow-hidden">
          <div className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-[728px] h-[506px] bg-gradient-to-b from-[#00FFD1] to-[#2400FF] opacity-60 blur-3xl rounded-full" />
          <div className="relative w-[720px] left-1/2 -translate-x-1/2 z-10 text-white pt-32 text-center flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 mb-6 animate-fade-in-down">
              <HiOutlineSparkles className="w-4 h-4 text-[#00FFD1]" />
              <span className="text-sm font-medium">
                AI-Powered Learning Platform
              </span>
            </div>
            <p className="font-bold text-6xl mb-5 leading-tight animate-fade-in-up">
              Build Your Learning
              <span className="bg-gradient-to-r from-[#00FFD1] to-[#00A3FF] bg-clip-text text-transparent">
                {" "}
                Roadmap
              </span>
            </p>
            <p className="text-xl w-[600px] text-gray-300 mb-8 animate-fade-in-up animate-delay-100">
              Create personalized learning paths, track your progress, and
              achieve your goals with our intelligent roadmap builder.
            </p>

            {/* Stats Row */}
            <div className="flex gap-8 mt-4">
              <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 animate-fade-in-up animate-delay-200 hover-lift">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <FaRoad className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <p className="text-2xl font-bold">
                    {yourCustomRoadmap.length}+
                  </p>
                  <p className="text-xs text-gray-400">My Roadmaps</p>
                </div>
              </div>
              <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 animate-fade-in-up animate-delay-300 hover-lift">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                  <FaUsers className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <p className="text-2xl font-bold">
                    {yourSharedRoadmap.length}+
                  </p>
                  <p className="text-xs text-gray-400">Shared With Me</p>
                </div>
              </div>
              <div className="flex items-center gap-3 px-5 py-3 rounded-2xl bg-white/5 backdrop-blur-sm border border-white/10 animate-fade-in-up animate-delay-400 hover-lift">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-emerald-600 flex items-center justify-center">
                  <FaChartLine className="w-5 h-5 text-white" />
                </div>
                <div className="text-left">
                  <p className="text-2xl font-bold">∞</p>
                  <p className="text-xs text-gray-400">Possibilities</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="z-10 pt-[520px] m-10 pb-[40px]">
        {/* Shared With Me Section */}
        <div className="flex flex-col mb-[40px] animate-fade-in-up animate-delay-200">
          <div className="flex flex-row justify-between items-center mb-6">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-purple-600 flex items-center justify-center">
                <FaUsers className="w-5 h-5 text-white" />
              </div>
              <div>
                <h2 className="text-white text-2xl font-bold">
                  Shared With Me
                </h2>
                <p className="text-gray-500 text-sm">
                  Roadmaps shared by others
                </p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center bg-[#1a2425] border border-gray-700 rounded-xl px-4 py-2.5 focus-within:border-[#157EFF] transition-colors">
                <IoSearch className="text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Search shared roadmaps..."
                  className="bg-transparent text-white text-sm ml-2 w-48 focus:outline-none placeholder-gray-500"
                  onChange={(e) => setSearchShared(e.target.value)}
                  value={searchShared}
                />
              </div>
            </div>
          </div>

          {isLoading && yourSharedRoadmap.length === 0 ? (
            <div className="flex justify-center items-center py-20">
              <div className="flex flex-col items-center gap-3">
                <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-700 border-t-[#157EFF]"></div>
                <p className="text-gray-400 text-sm">Loading roadmaps...</p>
              </div>
            </div>
          ) : yourSharedRoadmap.length !== 0 ? (
            <>
              <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-5 bg-gradient-to-b from-[#0F1415] to-[#151d1e] rounded-[24px] p-8 border border-gray-800/50 shadow-xl">
                {yourSharedRoadmap.map((roadmap) => (
                  <RoadmapItem
                    roadmap={roadmap}
                    key={roadmap.id}
                    owner={emails[roadmap.id] ?? undefined}
                    variant="shared"
                  />
                ))}
              </div>

              {/* shared pagination */}
              <div className="mt-6 flex items-center justify-between gap-4 bg-[#1a2425] rounded-xl p-4 border border-gray-800/50">
                <div className="text-sm text-gray-400">
                  {sharedTotalElements !== null ? (
                    <span>
                      Page{" "}
                      <span className="text-white font-medium">
                        {sharedPage}
                      </span>{" "}
                      of{" "}
                      <span className="text-white font-medium">
                        {sharedTotalPages}
                      </span>{" "}
                      — Total{" "}
                      <span className="text-[#00FFD1] font-medium">
                        {sharedTotalElements}
                      </span>{" "}
                      roadmaps
                    </span>
                  ) : (
                    <span>
                      Page{" "}
                      <span className="text-white font-medium">
                        {sharedPage}
                      </span>{" "}
                      of{" "}
                      <span className="text-white font-medium">
                        {sharedTotalPages}
                      </span>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-white">
                  <button
                    onClick={goSharedPrev}
                    disabled={sharedPage === 1 || isLoading}
                    className="w-10 h-10 rounded-xl bg-gray-800 border border-gray-700 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-700 hover:border-gray-600 transition-colors"
                  >
                    <RxTrackPrevious className="w-4 h-4" />
                  </button>

                  <div className="flex items-center gap-1">
                    {Array.from({ length: sharedTotalPages }, (_, i) => i + 1)
                      .slice(
                        Math.max(0, sharedPage - 3),
                        Math.min(sharedTotalPages, sharedPage + 2)
                      )
                      .map((p) => (
                        <button
                          key={p}
                          onClick={() => setSharedPage(p)}
                          disabled={isLoading}
                          className={`w-10 h-10 rounded-xl text-sm font-medium flex items-center justify-center transition-all ${
                            p === sharedPage
                              ? "bg-gradient-to-r from-purple-500 to-purple-600 text-white shadow-lg shadow-purple-500/30"
                              : "bg-gray-800 border border-gray-700 hover:bg-gray-700"
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                  </div>

                  <button
                    onClick={goSharedNext}
                    disabled={sharedPage === sharedTotalPages || isLoading}
                    className="w-10 h-10 rounded-xl bg-gray-800 border border-gray-700 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-700 hover:border-gray-600 transition-colors"
                  >
                    <RxTrackNext className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="py-16 text-center bg-gradient-to-b from-[#0F1415] to-[#151d1e] rounded-[24px] border border-gray-800/50">
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gray-800/50 flex items-center justify-center">
                <FaUsers className="w-8 h-8 text-gray-600" />
              </div>
              <p className="text-gray-400 text-lg font-medium">
                No shared roadmaps yet
              </p>
              <p className="text-gray-500 text-sm mt-1">
                When others share roadmaps with you, they'll appear here
              </p>
            </div>
          )}
        </div>

        {JSON.parse(localStorage.getItem(StorageKeys.PROFILE) || "").role ===
          USER_ROLES.TEACHER && (
          <div className="flex flex-col animate-fade-in-up animate-delay-300">
            <div className="flex justify-between items-center mb-6">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center">
                  <FaBookOpen className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-white text-2xl font-bold">My Roadmaps</h2>
                  <p className="text-gray-500 text-sm">
                    Your personal learning paths
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <div className="flex items-center bg-[#1a2425] border border-gray-700 rounded-xl px-4 py-2.5 focus-within:border-[#157EFF] transition-colors">
                  <IoSearch className="text-gray-400 w-5 h-5" />
                  <input
                    type="text"
                    placeholder="Search my roadmaps..."
                    className="bg-transparent text-white text-sm ml-2 w-48 focus:outline-none placeholder-gray-500"
                    onChange={(e) => setSearchMy(e.target.value)}
                  />
                </div>
                {JSON.parse(localStorage.getItem(StorageKeys.PROFILE) || "")
                  .role === USER_ROLES.TEACHER && (
                  <>
                    <button
                      onClick={() => setShowAIGenerateModal(true)}
                      className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-purple-600 to-pink-500 text-white rounded-xl font-semibold text-sm hover:from-purple-700 hover:to-pink-600 transition-all shadow-lg shadow-purple-500/25 hover:shadow-purple-500/40 hover-scale"
                    >
                      <HiOutlineSparkles className="w-4 h-4" />
                      AI Generate
                    </button>
                    <button
                      onClick={() => setShowCreateForm(true)}
                      className="flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#157EFF] to-[#0066DD] text-white rounded-xl font-semibold text-sm hover:from-[#1a8aff] hover:to-[#0073f0] transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 hover-scale"
                    >
                      <FaCirclePlus className="w-4 h-4" />
                      Create New
                    </button>
                  </>
                )}
              </div>
            </div>

            {isLoading && yourCustomRoadmap.length === 0 ? (
              <div className="flex justify-center items-center py-20">
                <div className="flex flex-col items-center gap-3">
                  <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-700 border-t-[#157EFF]"></div>
                  <p className="text-gray-400 text-sm">Loading roadmaps...</p>
                </div>
              </div>
            ) : yourCustomRoadmap.length !== 0 ? (
              <>
                <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-5 bg-gradient-to-b from-[#0F1415] to-[#151d1e] rounded-[24px] p-8 border border-gray-800/50 shadow-xl">
                  {yourCustomRoadmap.map((roadmap) => (
                    <RoadmapItem
                      roadmap={roadmap}
                      key={roadmap.id}
                      owner={myInfor ?? undefined}
                      variant="owned"
                    />
                  ))}
                </div>

                {/* my roadmaps pagination */}
                <div className="mt-6 flex items-center justify-between gap-4 bg-[#1a2425] rounded-xl p-4 border border-gray-800/50">
                  <div className="text-sm text-gray-400">
                    {myTotalElements !== null ? (
                      <span>
                        Page{" "}
                        <span className="text-white font-medium">{myPage}</span>{" "}
                        of{" "}
                        <span className="text-white font-medium">
                          {myTotalPages}
                        </span>{" "}
                        — Total{" "}
                        <span className="text-[#00FFD1] font-medium">
                          {myTotalElements}
                        </span>{" "}
                        roadmaps
                      </span>
                    ) : (
                      <span>
                        Page{" "}
                        <span className="text-white font-medium">{myPage}</span>{" "}
                        of{" "}
                        <span className="text-white font-medium">
                          {myTotalPages}
                        </span>
                      </span>
                    )}
                  </div>

                  <div className="flex items-center gap-2 text-white">
                    <button
                      onClick={goMyPrev}
                      disabled={myPage === 1 || isLoading}
                      className="w-10 h-10 rounded-xl bg-gray-800 border border-gray-700 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-700 hover:border-gray-600 transition-colors"
                    >
                      <RxTrackPrevious className="w-4 h-4" />
                    </button>

                    <div className="flex items-center gap-1">
                      {Array.from({ length: myTotalPages }, (_, i) => i + 1)
                        .slice(
                          Math.max(0, myPage - 3),
                          Math.min(myTotalPages, myPage + 2)
                        )
                        .map((p) => (
                          <button
                            key={p}
                            onClick={() => setMyPage(p)}
                            disabled={isLoading}
                            className={`w-10 h-10 rounded-xl text-sm font-medium flex items-center justify-center transition-all ${
                              p === myPage
                                ? "bg-gradient-to-r from-blue-500 to-blue-600 text-white shadow-lg shadow-blue-500/30"
                                : "bg-gray-800 border border-gray-700 hover:bg-gray-700"
                            }`}
                          >
                            {p}
                          </button>
                        ))}
                    </div>

                    <button
                      onClick={goMyNext}
                      disabled={myPage === myTotalPages || isLoading}
                      className="w-10 h-10 rounded-xl bg-gray-800 border border-gray-700 flex items-center justify-center disabled:opacity-40 disabled:cursor-not-allowed hover:bg-gray-700 hover:border-gray-600 transition-colors"
                    >
                      <RxTrackNext className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </>
            ) : (
              <div className="py-16 text-center bg-gradient-to-b from-[#0F1415] to-[#151d1e] rounded-[24px] border border-gray-800/50">
                <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gray-800/50 flex items-center justify-center">
                  <FaRoad className="w-8 h-8 text-gray-600" />
                </div>
                <p className="text-gray-400 text-lg font-medium">
                  No roadmaps yet
                </p>
                <p className="text-gray-500 text-sm mt-1 mb-4">
                  Create your first roadmap to start learning
                </p>
                <button
                  onClick={() => setShowCreateForm(true)}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-gradient-to-r from-[#157EFF] to-[#0066DD] text-white rounded-xl font-semibold text-sm hover:from-[#1a8aff] hover:to-[#0073f0] transition-all"
                >
                  <FaCirclePlus className="w-4 h-4" />
                  Create Your First Roadmap
                </button>
              </div>
            )}
          </div>
        )}
        {/* My Roadmaps Section */}
      </div>
    </div>
  );
}

function RoadmapItem({
  roadmap,
  owner,
  variant = "owned",
}: {
  roadmap: RoadmapResponse;
  owner?: UserEmailResponse | null;
  variant?: "owned" | "shared";
}) {
  const navigate = useNavigate();
  const handleClickRoadmap = (id: string) => () => navigate(`/roadmap/${id}`);

  const gradientColors =
    variant === "owned"
      ? "from-blue-500/10 to-transparent"
      : "from-purple-500/10 to-transparent";

  const accentColor = variant === "owned" ? "text-blue-400" : "text-purple-400";
  const borderHover =
    variant === "owned"
      ? "hover:border-blue-500/50"
      : "hover:border-purple-500/50";

  return (
    <div
      className={`group relative bg-[#1a2425] p-6 rounded-2xl cursor-pointer border border-gray-800/50 ${borderHover} transition-all duration-300 hover:shadow-xl hover:shadow-black/20 hover:-translate-y-1`}
      onClick={handleClickRoadmap(roadmap.id)}
    >
      {/* Gradient overlay */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${gradientColors} rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity`}
      ></div>

      <div className="relative">
        {/* Category Badge */}
        <div className="flex items-center justify-between mb-3">
          <span
            className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-gray-800/80 ${accentColor}`}
          >
            <IoFolder className="w-3 h-3" />
            {roadmap.category.name}
          </span>
          {variant === "shared" && (
            <span className="px-2 py-0.5 rounded-full text-[10px] font-medium bg-purple-500/20 text-purple-400">
              Shared
            </span>
          )}
        </div>

        {/* Title */}
        <h3 className="text-white text-lg font-bold mb-3 line-clamp-2 group-hover:text-[#00FFD1] transition-colors">
          {roadmap.name}
        </h3>

        {/* Description placeholder */}
        {roadmap.description && (
          <p className="text-gray-500 text-sm mb-4 line-clamp-2">
            {roadmap.description}
          </p>
        )}

        {/* Footer */}
        <div className="flex items-center justify-between pt-4 border-t border-gray-800/50">
          <div className="flex items-center gap-2">
            <img
              src={owner?.avatar ?? "/images/avatar.jpg"}
              className="rounded-full w-7 h-7 border-2 border-gray-700"
              alt={owner?.name ?? "Owner"}
            />
            <div>
              <p className="text-gray-300 text-sm font-medium">
                {owner?.name ?? owner?.name}
              </p>
              <p className="text-gray-500 text-xs">
                {variant === "owned" ? "Owner" : "Shared by"}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-gray-500 text-xs">
            <IoTime className="w-3.5 h-3.5" />
            <span>Updated recently</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function CreateRoadmapForm({ setOpen }: { setOpen: (open: boolean) => void }) {
  const navigate = useNavigate();
  const [roadmapCategories, setRoadmapCategories] = useState<RoadmapCategory[]>(
    []
  );

  const handleCreateRoadmap = async (data: CreateRoadmapRequest) => {
    try {
      const response = await RoadmapService.createRoadmap(data);
      const id = response?.result?.id;
      if (id) navigate(`/roadmap/edt/${id}`);
    } catch (error) {
      console.error("Error creating roadmap:", error);
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      const axiosError = error as AxiosError | any;
      if (axiosError?.data?.code === 1002) {
        toast.error(
          "Please enter a roadmap description (minimum 3 characters, maximum 100 characters). Please enter a roadmap name (minimum 3 characters, maximum 100 characters)."
        );
      }
    }
  };

  const schema = yup.object().shape({
    name: yup.string().min(3).max(100).required("Name is required"),
    description: yup
      .string()
      .min(3)
      .max(100)
      .required("Description is required"),
    roadmapCategoryId: yup.string().required("Category is required"),
  });

  const { control, handleSubmit, formState } = useForm<CreateRoadmapRequest>({
    defaultValues: { name: "", description: "", roadmapCategoryId: "" },
    resolver: yupResolver(schema),
  });

  useEffect(() => {
    const getRoadmapCategories = async () => {
      try {
        const response = await RoadmapService.getRoadmapCategories();
        setRoadmapCategories(response.result || []);
      } catch (error) {
        console.error("Error fetching roadmap categories:", error);
      }
    };
    getRoadmapCategories();
  }, []);

  return (
    <div className="bg-white rounded-2xl shadow-2xl w-[520px] overflow-hidden animate-scale-in">
      {/* Header */}
      <div className="bg-gradient-to-r from-blue-500 to-blue-600 px-6 py-5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-xl bg-white/20 flex items-center justify-center">
            <FaRoad className="w-6 h-6 text-white" />
          </div>
          <div>
            <h2 className="text-white text-xl font-bold">Create New Roadmap</h2>
            <p className="text-white/80 text-sm">Start your learning journey</p>
          </div>
        </div>
        <button
          onClick={() => setOpen(false)}
          className="w-9 h-9 rounded-lg bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
        >
          <IoCloseSharp className="w-5 h-5 text-white" />
        </button>
      </div>

      {/* Form Content */}
      <div className="p-6 space-y-5">
        <StandardInput id="name" label="Name" control={control} required />

        <div className="flex flex-col gap-2">
          <label
            htmlFor="description"
            className="text-sm font-semibold text-gray-700"
          >
            Description{" "}
            <span className="text-gray-400 font-normal">(optional)</span>
          </label>
          <textarea
            id="description"
            {...control.register("description")}
            rows={4}
            className={`  ${
              formState.errors.description
                ? "border-red-500 focus:border-red-500"
                : "border-blue-200 focus:border-blue-500"
            }
              outline-none
              focus:opacity-100 border-1
              focus:shadow-sm
              w-full rounded-xl focus:border-2  px-4 opacity-80 
              py-3 text-sm  transition-all 
              resize-none bg-gray-50 focus:bg-white`}
            placeholder="Describe what this roadmap is about..."
          />
          {formState.errors.description && (
            <div className="flex items-center gap-1.5 mt-2">
              <div className="w-1 h-1 rounded-full bg-red-500"></div>
              <p className="text-red-500 text-xs font-medium">
                {formState.errors.description.message}
              </p>
            </div>
          )}
        </div>

        <FloatingSelect
          id="roadmapCategoryId"
          label="Category"
          theme="light"
          control={control}
          options={roadmapCategories.map((category) => ({
            label: category.name,
            value: category.id,
          }))}
        />

        {/* Tips Section */}
        <div className="bg-blue-50 rounded-xl p-4 border border-blue-100">
          <div className="flex items-start gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
              <IoSparkles className="w-4 h-4 text-blue-600" />
            </div>
            <div>
              <p className="text-sm font-medium text-blue-900">Pro tip</p>
              <p className="text-xs text-blue-700 mt-0.5">
                Choose a descriptive name and category to make your roadmap
                easier to find and share with others.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex items-center justify-end gap-3">
        <button
          onClick={() => setOpen(false)}
          className="px-5 py-2.5 rounded-xl text-gray-600 hover:bg-gray-200 transition-colors font-medium"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit(handleCreateRoadmap)}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-500 to-blue-600 text-white font-semibold hover:from-blue-600 hover:to-blue-700 transition-all shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 flex items-center gap-2 hover-scale"
        >
          <FaCirclePlus className="w-4 h-4" />
          Create Roadmap
        </button>
      </div>
    </div>
  );
}

export default Dashboard;
