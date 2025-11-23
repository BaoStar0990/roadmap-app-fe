import { FaRegEdit } from "react-icons/fa";
import { IoCloseSharp, IoEarthOutline, IoEyeOutline } from "react-icons/io5";
import { PiDotsThreeBold } from "react-icons/pi";
import Button from "../Button/Button";
import { IoMdArrowDropdown } from "react-icons/io";
import { useEffect, useState, type ReactElement } from "react";
import Access from "../../features/roadmap/components/access/Access";
import type {
  CreateRoadmapRequest,
  RoadmapCategory,
  RoadmapResponse,
} from "../../types/dto/roadmap.dto";
import { yupResolver } from "@hookform/resolvers/yup";
import StandardInput from "../StandardInput/StandardInput";
import FloatingSelect from "../FloatingSelect/FloatingSelect";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { RoadmapService } from "../../features/roadmap/services/roadmap.service";
import socket from "../../socket/socket";
import { useNavigate } from "react-router-dom";
import { CiLock } from "react-icons/ci";
import { HiOutlineUserGroup } from "react-icons/hi2";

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
    <div className="pt-2 pb-2 pl-3 pr-3  border-b-1 border-[#676767] flex flex-row justify-between flex-wrap">
      {openAcess && (
        <div
          className="fixed inset-0 bg-black opacity-49 z-199"
          onClick={() => setOpenAcess(false)}
        ></div>
      )}
      {openAcess && (
        <div className="fixed z-200 inset-0 flex items-center justify-center  ">
          <Access
            roadmapId={roadmap.id}
            setOpen={setOpenAcess}
            scope={roadmap.scope}
          />
        </div>
      )}
      <div className="">
        <div className="flex flex-row gap-1 items-center">
          <div className="font-bold text-[18px]">{roadmap.name}</div>
          <FaRegEdit
            className="cursor-pointer"
            onClick={() => setOpenEditorInfor(!openEditorInfor)}
          />
          <PiDotsThreeBold className="cursor-pointer" />
        </div>
        <div className="line-clamp-1">
          {roadmap.description && roadmap.description.length > 100
            ? roadmap.description.slice(0, 100) + "..."
            : roadmap.description}
        </div>
      </div>
      <div className="flex flex-row gap-3 pt-1 pb-1">
        <div
          onClick={() => setOpenAcess(true)}
          className="flex flex-row items-center justify-start gap-2 
                       text-[#979797] p-2  cursor-pointer hover:bg-[#f2f2f2]"
        >
          {scope?.icon}
          {scope?.label}
          <IoMdArrowDropdown className="w-[14px] h-[14px]" />
        </div>
        <Button
          text="Live View"
          icon={<IoEyeOutline />}
          backgroundColor="#157EFF"
          textColor="#FFFFFF"
          hoverColor="#157effda"
          onClick={() => {
            navigate(`/roadmap/${roadmap.id}`);
          }}
        />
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
          className="fixed top-0 lef-0 h-full w-full bg-black opacity-49 z-[119]"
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
    name: yup.string().required("Name is required"),
    description: yup.string().nullable().default(null),
    roadmapCategoryId: yup.string().required("Category is required"),
  });
  const { control, handleSubmit } = useForm<CreateRoadmapRequest>({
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
    <div className="bg-white rounded-lg p-5 flex flex-col justify-between w-[552px] h-full gap-2 shrink">
      <div className="flex flex-row justify-between items-center">
        <div>
          <p className="text-2xl">Update roadmap</p>
          <p className="text-[#979797] text-xs">
            Provide roadmap information to get started
          </p>
        </div>
        <IoCloseSharp
          className="p-2 w-[40px] h-[40px] rounded-lg cursor:pointer hover:bg-gray-200"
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
          onClick={handleSubmit(handleUpdateInforRoadmap)}
        />
      </div>
    </div>
  );
}

export default EditorHeader;
