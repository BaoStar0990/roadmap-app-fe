import { FaRegEdit } from "react-icons/fa";
import { IoCloseSharp, IoEarthOutline, IoEyeOutline } from "react-icons/io5";
import { PiDotsThreeBold } from "react-icons/pi";
import { IoMdArrowDropdown } from "react-icons/io";
import { useEffect, useState, type ReactElement } from "react";
import Access from "../../features/roadmap/components/access/Access";
import type {
  CreateRoadmapRequest,
  RoadmapCategory,
  RoadmapResponse,
} from "../../types/dto/roadmap.dto";
import { yupResolver } from "@hookform/resolvers/yup";
import FloatingSelect from "../FloatingSelect/FloatingSelect";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { RoadmapService } from "../../features/roadmap/services/roadmap.service";
import socket from "../../socket/socket";
import { useNavigate } from "react-router-dom";
import { CiLock } from "react-icons/ci";
import { HiOutlineUserGroup } from "react-icons/hi2";
import { toast } from "react-toastify";
import StandardInput from "../StandardInput/StandardInput";

type Scope = {
  label: string;
  icon: ReactElement;
};
const scopes: Scope[] = [
  { label: "Public", icon: <IoEarthOutline className="w-[24px] h-[24px]" /> },
  { label: "Private", icon: <CiLock className="w-[24px] h-[24px]" /> },
  {
    label: "Group",
    icon: <HiOutlineUserGroup className="w-[24px] h-[24px]" />,
  },
];

function EditorHeader({
  roadmap,
  setRoadmap,
}: {
  roadmap: RoadmapResponse;
  setRoadmap: (roadmap: RoadmapResponse) => void;
}) {
  const [openAcess, setOpenAcess] = useState(false);
  const [openEditorInfor, setOpenEditorInfor] = useState(false);
  const [scope, setScope] = useState<Scope>();
  const navigate = useNavigate();

  useEffect(() => {
    if (roadmap.scope === "PUBLIC") {
      setScope(scopes.at(0));
    } else if (roadmap.scope === "PRIVATE") {
      setScope(scopes.at(1));
    } else if (roadmap.scope === "GROUP") {
      setScope(scopes.at(2));
    }
  }, [scope, setScope, roadmap]);

  return (
    <div className="py-3 px-4 bg-white border-b border-gray-200 flex flex-row justify-between items-center flex-wrap shadow-sm">
      {openAcess && (
        <div
          className="fixed inset-0 bg-black/50 z-[199]"
          onClick={() => setOpenAcess(false)}
        ></div>
      )}
      {openAcess && (
        <div className="fixed z-[200] inset-0 flex items-center justify-center">
          <Access
            roadmapId={roadmap.id}
            setOpen={setOpenAcess}
            scope={roadmap.scope}
            onScopeChange={(newScope) => {
              setRoadmap({ ...roadmap, scope: newScope });
            }}
          />
        </div>
      )}
      <div className="flex flex-col gap-0.5">
        <div className="flex flex-row gap-2 items-center">
          <h1 className="font-bold text-lg text-gray-800">{roadmap.name}</h1>
          <button
            className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors"
            onClick={() => setOpenEditorInfor(!openEditorInfor)}
          >
            <FaRegEdit className="w-4 h-4 text-gray-500" />
          </button>
          <button className="p-1.5 rounded-lg hover:bg-gray-100 transition-colors">
            <PiDotsThreeBold className="w-4 h-4 text-gray-500" />
          </button>
        </div>
        <p className="text-sm text-gray-500 line-clamp-1 max-w-md">
          {roadmap.description && roadmap.description.length > 80
            ? roadmap.description.slice(0, 80) + "..."
            : roadmap.description || "No description"}
        </p>
      </div>
      <div className="flex flex-row gap-3 items-center">
        <button
          onClick={() => setOpenAcess(true)}
          className="flex flex-row items-center gap-2 px-3 py-2 rounded-lg
                     text-gray-600 hover:bg-gray-100 transition-colors border border-gray-200"
        >
          {scope?.icon}
          <span className="text-sm font-medium">{scope?.label}</span>
          <IoMdArrowDropdown className="w-4 h-4" />
        </button>
        <button
          onClick={() => navigate(`/roadmap/${roadmap.id}`)}
          className="flex items-center gap-2 px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-lg hover:bg-blue-600 transition-colors shadow-sm"
        >
          <IoEyeOutline className="w-4 h-4" />
          Live View
        </button>
      </div>
      {openEditorInfor && (
        <div className="fixed top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-[120]">
          <EdiorInfoModal
            setOpen={setOpenEditorInfor}
            roadmap={roadmap}
            setRoadmap={setRoadmap}
          />
        </div>
      )}
      {openEditorInfor && (
        <div
          className="fixed inset-0 bg-black/50 z-[119]"
          onClick={() => setOpenEditorInfor(false)}
        ></div>
      )}
    </div>
  );
}

function EdiorInfoModal({
  setOpen,
  roadmap,
  setRoadmap,
}: {
  setOpen: (open: boolean) => void;
  roadmap: RoadmapResponse;
  setRoadmap: (roadmap: RoadmapResponse) => void;
}) {
  const [roadmapCategories, setRoadmapCategories] = useState<RoadmapCategory[]>(
    []
  );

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
    defaultValues: {
      name: roadmap.name,
      description: roadmap.description,
      roadmapCategoryId: roadmap.category.id,
    },
    resolver: yupResolver(schema),
  });

  const handleUpdateInforRoadmap = async (data: CreateRoadmapRequest) => {
    console.log(data);
    const socketData = {
      roadmapId: roadmap.id,
      name: data.name,
      description: data.description,
      roadmapCategoryId: data.roadmapCategoryId,
    };
    socket.emit("update_info_roadmap", socketData);
    if (!roadmap) return;

    const updated = {
      ...roadmap,
      id: socketData.roadmapId ?? roadmap.id,
      name: socketData.name ?? roadmap.name,
      description: socketData.description ?? roadmap.description,
      category:
        roadmapCategories.find((c) => c.id === socketData.roadmapCategoryId) ??
        roadmap.category,
    };

    setRoadmap(updated);
    setOpen(false);
    toast.success("Cập nhật roadmap thành công!", {
      position: "top-right",
      autoClose: 3000,
    });
  };

  useEffect(() => {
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
  }, []);

  return (
    <div className="bg-white rounded-3xl flex flex-col w-[520px] shadow-2xl overflow-hidden">
      {/* Header with gradient */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 px-6 py-5">
        <div className="flex flex-row justify-between items-center">
          <div>
            <h2 className="text-xl font-bold text-white">Edit Roadmap Info</h2>
            <p className="text-blue-100 text-sm mt-1">
              Update your roadmap details
            </p>
          </div>
          <button
            onClick={() => setOpen(false)}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 transition-colors"
          >
            <IoCloseSharp className="w-5 h-5 text-white" />
          </button>
        </div>
      </div>

      {/* Form */}
      <div className="p-6 flex flex-col gap-5">
        <div className="flex flex-col gap-2">
          <StandardInput id="name" label="Name" control={control} required />
        </div>

        <div className="flex flex-col gap-2">
          <label
            htmlFor="description"
            className="text-sm font-semibold text-gray-700"
          >
            Description <span className="text-red-500">*</span>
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

        <div className="flex flex-col gap-2">
          <label className="text-sm font-semibold text-gray-700 flex items-center gap-1">
            Category <span className="text-red-500">*</span>
          </label>
          <FloatingSelect
            id="roadmapCategoryId"
            label=""
            theme="light"
            control={control}
            options={roadmapCategories.map((category) => ({
              label: category.name,
              value: category.id,
            }))}
          />
        </div>
      </div>

      {/* Footer */}
      <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex flex-row justify-end gap-3">
        <button
          onClick={() => setOpen(false)}
          className="px-6 py-2.5 rounded-xl border-2 border-gray-200 text-gray-600 font-semibold text-sm hover:bg-gray-100 hover:border-gray-300 transition-all"
        >
          Cancel
        </button>
        <button
          onClick={handleSubmit(handleUpdateInforRoadmap)}
          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-semibold text-sm hover:from-blue-700 hover:to-indigo-700 transition-all shadow-lg shadow-blue-500/25"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
}

export default EditorHeader;
