import { yupResolver } from "@hookform/resolvers/yup";
import { AxiosError } from "axios";
import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { FaCirclePlus } from "react-icons/fa6";
import { IoCloseSharp } from "react-icons/io5";
import { useNavigate } from "react-router-dom";
import { Bounce, ToastContainer } from "react-toastify";
import * as yup from "yup";
import Button from "../components/Button/Button";
import FloatingSelect from "../components/FloatingSelect/FloatingSelect";
import StandardInput from "../components/StandardInput/StandardInput";
import { userService } from "../features/auth/services/user.service";
import { RoadmapService } from "../features/roadmap/services/roadmap.service";
import type {
  CreateRoadmapRequest,
  RoadmapCategory,
  RoadmapResponse,
} from "../types/dto/roadmap.dto";
import type { UserEmailResponse } from "../types/dto/user.dto";

function Dashboard() {
  const navigate = useNavigate();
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

  useEffect(() => {
    const fetchYourCustomRoadmap = async () => {
      try {
        setIsLoading(true);
        const response = await RoadmapService.getMyRoadmap({
          size: 5,
          page: 1,
        });
        if (!response?.result?.data) return;

        // fetch owner emails
        const emailEntries = await Promise.all(
          response.result.data.map(async (roadmap) => {
            try {
              const res = await userService.getEmailsOfUser(
                undefined,
                roadmap.ownerId
              );
              return [roadmap.id, res.result?.data.at(0) ?? null] as const;
            } catch (err) {
              console.error(err);
              return [roadmap.id, null] as const;
            }
          })
        );

        const emailsMap: Record<string, UserEmailResponse | null> =
          Object.fromEntries(emailEntries);
        setEmails(emailsMap);

        setYourCustomRoadmap(response.result.data);
        setIsLoading(false);
      } catch (error) {
        console.error("Error fetching my roadmap:", error);
        if (error instanceof AxiosError) {
          if (error.response?.data?.code === 1003) {
            navigate("/auth/?section=sign-in");
          }
        }
      }
    };

    fetchYourCustomRoadmap();
    setYourSharedRoadmap([]);
  }, [navigate]);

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
          <div className="text-white text-2xl font-bold text-center pb-[24px]">
            Your progress
          </div>
          {yourSharedRoadmap.length !== 0 && (
            <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-4 border-[#157EFF] border-solid bg-[#0F1415] rounded-[32px] p-[40px] border-t-[1.5px]">
              {yourSharedRoadmap.map((roadmap) => (
                <RoadmapItem
                  roadmap={roadmap}
                  key={roadmap.id}
                  owner={emails[roadmap.id] ?? undefined}
                />
              ))}
            </div>
          )}
        </div>

        <div className="flex flex-col">
          <div className="flex justify-between items-center pb-[24px]">
            <div className="text-white text-2xl font-bold text-center">
              Your custom roadmaps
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

          {isLoading ? (
            <div className="flex justify-center items-center py-20">
              <div className="animate-spin rounded-full h-10 w-10 border-4 border-gray-300 border-t-[#157EFF]"></div>
            </div>
          ) : (
            yourCustomRoadmap.length !== 0 && (
              <div className="grid lg:grid-cols-3 md:grid-cols-2 sm:grid-cols-1 gap-4 border-[#157EFF] border-solid bg-[#0F1415] rounded-[32px] border-t-[1.5px] p-[40px]">
                {yourCustomRoadmap.map((roadmap) => (
                  <RoadmapItem
                    roadmap={roadmap}
                    key={roadmap.id}
                    owner={emails[roadmap.id] ?? undefined}
                  />
                ))}
              </div>
            )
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

  const { control, handleSubmit } = useForm<CreateRoadmapRequest>({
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
            {...control.register("description")}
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
