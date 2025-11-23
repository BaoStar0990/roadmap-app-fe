import type { Edge, Node } from "@xyflow/react";
import { useEffect, useState } from "react";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaRegEdit } from "react-icons/fa";
import { FaListCheck } from "react-icons/fa6";
import { IoMdArrowBack } from "react-icons/io";
import { IoLockClosedOutline, IoShareSocialOutline } from "react-icons/io5";
import { LuDot } from "react-icons/lu";
import { RiDeleteBin6Line } from "react-icons/ri";
import { useNavigate, useParams } from "react-router-dom";
import ActionDropdown from "../components/ActionDropdown/ActionDropdown";
import Button from "../components/Button/Button";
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
import { userService } from "../features/auth/services/user.service";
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

  const { id } = useParams();
  const navigate = useNavigate();
  const handleEditRoadmap = () => {
    navigate(`/roadmap/edt/${id}`);
  };
  const dispatch = useAppDispatch();

  // ds các action trong dropdown
  const dropdownItems = [
    {
      icon: <FaRegEdit className="w-[14px] h-[14px]" />,
      label: "Edit",
      onClick: handleEditRoadmap,
    },
    {
      icon: <IoLockClosedOutline className="w-[14px] h-[14px]" />,
      label: "Sharing",
      onClick: () => console.log("Sharing clicked"),
    },
    {
      icon: <FaListCheck className="w-[14px] h-[14px]" />,
      label: "Quiz choice",
      onClick: () => {
        navigate("quiz", {
          state: stateQuiz,
        });
      },
    },
    {
      icon: <RiDeleteBin6Line className="w-[14px] h-[14px]" />,
      label: "Delete",
      onClick: () => console.log("Delete clicked"),
    },
  ];
  const fetchOwnerInfo = async (roadmap: RoadmapResponse) => {
    try {
      const res = await userService.getEmailsOfUser(undefined, roadmap.ownerId);
      setOwnerInfo(res.result?.data.at(0));
    } catch (err) {
      console.error(err);
    }
  };

  useEffect(() => {
    // get data roadmap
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
      })
      .catch((err) => console.log(err));
    // get node trackings
    RoadmapService.getTracking(id || "").then((res) => {
      console.log(res.result);
      if (res.result?.nodeTrackingStatus)
        setNodeTracking(res.result?.nodeTrackingStatus);
    });
  }, []);

  useEffect(() => {
    console.log("nodes change", nodes);
  }, [nodes]);
  return (
    <div className="bg-white ">
      {openAction && (
        <div
          className="absolute w-full h-full z-199"
          onClick={() => setOpenAction(false)}
        ></div>
      )}
      <div className="grid grid-cols-4 pt-4 pb-8">
        <div className="col-span-2 col-start-2">
          <div className="flex flex-col gap-3">
            <div>Create by {ownerInfo?.name}</div>
            <div className="text-[32px] font-bold">{roadmap?.name}</div>
            <div className="text-[#8A8A8A]">{roadmap?.description}</div>
            <div className="flex flex-row justify-between">
              <div className="flex flex-row gap-4">
                <Button
                  text="Back"
                  icon={<IoMdArrowBack />}
                  backgroundColor="#A8B6B8"
                  textColor="#FFFFFF"
                />
                <Button
                  text="Share"
                  icon={<IoShareSocialOutline />}
                  backgroundColor="#FDC700"
                />
              </div>
              {roadmap?.permission !== "VIEW" && (
                <div className="relative">
                  <Button
                    text="Action"
                    icon={<BsThreeDotsVertical />}
                    onClick={() => setOpenAction(true)}
                    border={true}
                    hoverColor="#eff0f0"
                  />
                  <ActionDropdown isOpen={openAction} items={dropdownItems} />
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
      <div className="relative grid grid-cols-4">
        <div className="absolute z-10 w-full top-1/2 left-0 h-[0.75px] bg-[#979797] col-span-4 "></div>
        <div className="relative z-20 col-span-2 col-start-2 bg-white">
          <div className="flex flex-row justify-between border p-[8px] rounded-[10px]">
            <div className="flex flex-row items-center justify-center gap-1">
              <div className="bg-[#4BFF4E] text-[#0CA834] rounded-[5px] pl-1 pr-1">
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
              <LuDot />
              <div>
                {
                  nodeTracking?.filter((n) => n.trackingStatus === "DONE")
                    .length
                }{" "}
                Completed
              </div>
              <LuDot />
              <div>
                {
                  nodeTracking?.filter(
                    (n) => n.trackingStatus === "IN_PROGRESS"
                  ).length
                }{" "}
                In progress
              </div>
              <LuDot />
              <div>
                {
                  nodeTracking?.filter((n) => n.trackingStatus === "SKIP")
                    .length
                }{" "}
                Skip
              </div>
              <LuDot />
              <div>{nodeTracking?.length} Total</div>
            </div>
            <p className="text-[#8A8A8A] font-bold">Track progress</p>
          </div>
        </div>
      </div>
      <div className="h-[800px]">
        <RoadmapViewer nodes={nodes} edges={edges} />
      </div>
    </div>
  );
}

export default ViewRoadmapPage;
