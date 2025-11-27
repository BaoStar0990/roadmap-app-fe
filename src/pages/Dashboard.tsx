import { yupResolver } from "@hookform/resolvers/yup";
import { AxiosError } from "axios";
import { useCallback, useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FaCirclePlus } from "react-icons/fa6";
import { IoCloseSharp, IoSearch } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { Bounce, ToastContainer } from "react-toastify";
import * as yup from "yup";
import Button from "../components/Button/Button";
import FloatingSelect from "../components/FloatingSelect/FloatingSelect";
import StandardInput from "../components/StandardInput/StandardInput";
import { userService } from "../features/auth/services/user.service";
import { RoadmapService } from "../features/roadmap/services/roadmap.service";
import { RxTrackNext, RxTrackPrevious } from "react-icons/rx";

import type {
  CreateRoadmapRequest,
  RoadmapCategory,
  RoadmapResponse,
} from "../types/dto/roadmap.dto";
import type { UserEmailResponse } from "../types/dto/user.dto";

function Dashboard() {
  const navigate = useNavigate();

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

        // fetch emails
        if (data.length > 0) await fetchEmailsForRoadmaps(data);

        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching my roadmap:", error);
        setIsLoading(false);
        if (error instanceof AxiosError) {
          if (error.response?.data?.code === 1003) {
            navigate("/auth/?section=sign-in");
          }
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [myPage, mySize, searchMy]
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
        if (error instanceof AxiosError) {
          if (error.response?.data?.code === 1003) {
            navigate("/auth/?section=sign-in");
          }
        }
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [sharedPage, sharedSize, searchShared]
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
  }, [myPage, mySize, fetchMyRoadmaps]);

  useEffect(() => {
    fetchSharedRoadmaps(sharedPage, sharedSize);
  }, [sharedPage, sharedSize, fetchSharedRoadmaps]);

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

      <div className="absolute inset-0 bg-[#0F1415] m-3 z-0 h-[564px] rounded-b-[32px] ml-10 mr-10">
        <div className="relative overflow-hidden">
          <div className="absolute -top-1/2 left-1/2 -translate-x-1/2 w-[728px] h-[506px] bg-gradient-to-b from-[#00FFD1] to-[#2400FF] opacity-60 blur-3xl rounded-full" />
          <div className="relative w-[720px] left-1/2 -translate-x-1/2 z-10 text-white pt-40 text-center flex flex-col items-center">
            <p className="font-bold text-7xl mb-5">
              Everything About Website & Beyond
            </p>
            <p className="text-2xl w-[600px]">
              Pellentesque vel consequat amet tincidunt sodales. Idetac
              tristique lectus sed eu consequat egestas dui faucibus.
            </p>
          </div>
        </div>
      </div>

      <div className="z-10 pt-[500px] m-10 pb-[40px]">
        <div className="flex flex-col mb-[30px]">
          <div className="flex flex-row justify-between items-center">
            <div className="text-white text-2xl font-bold text-center pb-[24px]">
              Shared With Me
            </div>
            <div
              className="flex flex-row justify-center items-center text-white 
                text-sm font-bold text-center border-1 border border-gray-600 rounded-md px-2 py-1"
            >
              <input
                type="text"
                className="focus:outline-none"
                onChange={(e) => setSearchShared(e.target.value)}
                value={searchShared}
              />
              <IoSearch className="cursor-pointer hover:scale-120 transform duration-200" />
            </div>{" "}
          </div>

          {isLoading && yourSharedRoadmap.length === 0 ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-10 w-10 border-4 border-gray-300 border-t-[#157EFF]"></div>
            </div>
          ) : yourSharedRoadmap.length !== 0 ? (
            <>
              <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-4 border-[#157EFF] border-solid bg-[#0F1415] rounded-[32px] p-[40px] border-t-[1.5px]">
                {yourSharedRoadmap.map((roadmap) => (
                  <RoadmapItem
                    roadmap={roadmap}
                    key={roadmap.id}
                    owner={emails[roadmap.id] ?? undefined}
                  />
                ))}
              </div>

              {/* shared pagination */}
              <div className="mt-4 flex items-center justify-between gap-4">
                <div className="text-sm text-gray-300">
                  {sharedTotalElements !== null ? (
                    <span>
                      Hiển thị trang <strong>{sharedPage}</strong> /{" "}
                      <strong>{sharedTotalPages}</strong> — tổng{" "}
                      <strong>{sharedTotalElements}</strong> roadmap
                    </span>
                  ) : (
                    <span>
                      Trang <strong>{sharedPage}</strong> /{" "}
                      <strong>{sharedTotalPages}</strong>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2 text-white">
                  <button
                    onClick={goSharedPrev}
                    disabled={sharedPage === 1 || isLoading}
                    className="px-4 py-2 rounded-xl border border-gray-600 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <RxTrackPrevious />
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
                          className={`w-9 h-9 rounded-full text-sm flex items-center justify-center ${
                            p === sharedPage
                              ? "bg-[#157EFF] text-white"
                              : "bg-transparent border border-gray-700"
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                  </div>

                  <button
                    onClick={goSharedNext}
                    disabled={sharedPage === sharedTotalPages || isLoading}
                    className="px-4 py-2 rounded-xl border border-gray-600 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <RxTrackNext />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="py-8 text-center text-gray-400">
              Không có roadmap được chia sẻ.
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="flex justify-between items-center pb-[24px]">
            <div className="flex flex-row gap-4 justify-center items-center">
              <div className="text-white text-2xl font-bold text-center">
                My Roadmaps
              </div>
              <div
                className="flex flex-row justify-center items-center text-white 
                text-sm font-bold text-center border-1 border border-gray-600 rounded-md px-2 py-1"
              >
                <input
                  type="text"
                  className="focus:outline-none"
                  onChange={(e) => setSearchMy(e.target.value)}
                />
                <IoSearch className="cursor-pointer hover:scale-120 transform duration-200" />
              </div>
            </div>

            <Button
              text="Create"
              icon={<FaCirclePlus />}
              backgroundColor="#157EFF"
              textColor="#FFFFFF"
              paddingBottom={8}
              paddingTop={8}
              hoverColor="#157effda"
              onClick={() => setShowCreateForm(true)}
            />
          </div>

          {isLoading && yourCustomRoadmap.length === 0 ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-10 w-10 border-4 border-gray-300 border-t-[#157EFF]"></div>
            </div>
          ) : yourCustomRoadmap.length !== 0 ? (
            <>
              <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-4 border-[#157EFF] border-solid bg-[#0F1415] rounded-[32px] border-t-[1.5px] p-[40px]">
                {yourCustomRoadmap.map((roadmap) => (
                  <RoadmapItem
                    roadmap={roadmap}
                    key={roadmap.id}
                    owner={emails[roadmap.id] ?? undefined}
                  />
                ))}
              </div>

              {/* my roadmaps pagination */}
              <div className="mt-4 flex items-center justify-between gap-4">
                <div className="text-sm text-gray-300">
                  {myTotalElements !== null ? (
                    <span>
                      Hiển thị trang <strong>{myPage}</strong> /{" "}
                      <strong>{myTotalPages}</strong> — tổng{" "}
                      <strong>{myTotalElements}</strong> roadmap
                    </span>
                  ) : (
                    <span>
                      Trang <strong>{myPage}</strong> /{" "}
                      <strong>{myTotalPages}</strong>
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2  text-white">
                  <button
                    onClick={goMyPrev}
                    disabled={myPage === 1 || isLoading}
                    className="px-4 py-2 rounded-xl border border-gray-600 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <RxTrackPrevious />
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
                          className={`w-9 h-9 rounded-full text-sm flex items-center justify-center ${
                            p === myPage
                              ? "bg-[#157EFF] text-white"
                              : "bg-transparent border border-gray-700"
                          }`}
                        >
                          {p}
                        </button>
                      ))}
                  </div>

                  <button
                    onClick={goMyNext}
                    disabled={myPage === myTotalPages || isLoading}
                    className="px-4 py-2 rounded-xl border border-gray-600 text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <RxTrackNext />
                  </button>
                </div>
              </div>
            </>
          ) : (
            <div className="py-8 text-center text-gray-400">
              Bạn chưa có roadmap nào.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function RoadmapItem({
  roadmap,
  owner,
}: {
  roadmap: RoadmapResponse;
  owner?: UserEmailResponse | null;
}) {
  const navigate = useNavigate();
  const handleClickRoadmap = (id: string) => () => navigate(`/roadmap/${id}`);

  return (
    <div
      className="bg-[#212A2B] p-[24px] rounded-[24px] shadow-inner cursor-pointer"
      style={{
        boxShadow:
          "inset 0 2px 6px rgba(255,255,255,0.1), inset 0 -2px 6px rgba(0,0,0,0.5)",
      }}
      onClick={handleClickRoadmap(roadmap.id)}
    >
      <div className="text-white font-[26px] font-bold pb-2">
        {roadmap.name}
      </div>
      <div className="flex gap-3">
        <div className="flex gap-1 items-center">
          <img
            src={owner?.avatar ?? "/images/avatar.jpg"}
            className="rounded-full w-[20px] h-[20px]"
          />
          <div className="text-[#6C8184]">{owner?.name ?? "Unknown"}</div>
        </div>
        <div className="text-[#6C8184]">{roadmap.category.name}</div>
        <div className="text-[#6C8184]">15 modules</div>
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
    }
  };

  const schema = yup.object().shape({
    name: yup.string().required("Name is required"),
    description: yup.string().nullable().default(null),
    roadmapCategoryId: yup.string().required("Category is required"),
  });

  const { control, handleSubmit, register } = useForm<CreateRoadmapRequest>({
    defaultValues: { name: "", description: null, roadmapCategoryId: "" },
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
    <div className="bg-white rounded-lg p-5 flex flex-col justify-between w-[552px] h-full gap-2 shrink">
      <div className="flex flex-row justify-between items-center">
        <div>
          <p className="text-2xl">Create roadmap</p>
          <p className="text-[#979797] text-xs">
            Provide roadmap information to get started
          </p>
        </div>
        <IoCloseSharp
          className="p-2 w-[40px] h-[40px] rounded-lg cursor-pointer hover:bg-gray-200"
          onClick={() => setOpen(false)}
        />
      </div>

      <div className="flex flex-col justify-center items-center">
        <StandardInput id="name" label="Name" control={control} required />
        <div className="flex flex-col gap-1 w-full mb-7">
          <label htmlFor="description" className="text-sm font-medium">
            Description
          </label>
          <textarea
            id="description"
            {...register("description")}
            rows={4}
            className="w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:ring-blue-500"
            placeholder="Enter roadmap description..."
          />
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
      </div>

      <div className="flex flex-row justify-between items-start">
        <Button
          text="Cancel"
          border={true}
          textColor="#585858ff"
          rounded={8}
          onClick={() => setOpen(false)}
        />
        <Button
          text="Save"
          textColor="#FFFFFF"
          backgroundColor="#05ba02ff"
          paddingTop={5}
          paddingBottom={5}
          rounded={8}
          onClick={handleSubmit(handleCreateRoadmap)}
        />
      </div>
    </div>
  );
}

export default Dashboard;
