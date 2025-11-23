import { CiLock } from "react-icons/ci";
import { HiOutlineUserGroup } from "react-icons/hi2";
import { IoCloseSharp, IoEarthOutline } from "react-icons/io5";
import { MdInsertLink } from "react-icons/md";
import Button from "../../../../components/Button/Button";
import GroupContent from "./GroupContent";
import { useState } from "react";
import PrivateContent from "./PrivateContent";
import PublicContent from "./PublicContent";
import { RoadmapService } from "../../services/roadmap.service";
import {
  AccessStatusRoadmapEnum,
  type AccessStatusRoadmap,
} from "../../../../types/dto/roadmap.dto";
import { Bounce, toast, ToastContainer } from "react-toastify";

function Access({
  roadmapId,
  setOpen,
  scope,
}: {
  roadmapId: string;
  setOpen: (open: boolean) => void;
  scope: string;
}) {
  const [accessScope, setAccessScope] = useState<string>(scope);
  const handleUpdateScope = (scope: AccessStatusRoadmap) => {
    RoadmapService.updateScopeRoadmap(roadmapId, scope)
      .then(() => {
        console.log("Success");
        toast.success("Update scope successfully");
      })
      .catch((e) => {
        console.log(e);
        toast.error(e instanceof Error ? e.message : "Failed to update avatar");
      });
  };

  return (
    <div className="bg-white rounded-lg p-5 flex flex-col justify-between w-[552px] h-[470px] gap-3 shrink ">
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
      <div className="flex flex-row justify-between items-center">
        <div>
          <p className="text-2xl">Sharing roadmap</p>
          <p className="text-[#979797] text-xs">
            Pick and modify who can access this roadmap
          </p>
        </div>
        <IoCloseSharp
          className="p-2 w-[40px] h-[40px] rounded-lg cursor:pointer hover:bg-gray-200"
          onClick={() => setOpen(false)}
        />
      </div>
      <div className="flex flex-row justify-start gap-3">
        <Button
          icon={<CiLock />}
          backgroundColor={accessScope === "PRIVATE" ? "#e1e1e183" : "#FFFFFF"}
          text="Only me"
          border={true}
          borderColor={accessScope === "PRIVATE" ? "#000000" : "#979797"}
          onClick={() => {
            setAccessScope("PRIVATE");
            handleUpdateScope(AccessStatusRoadmapEnum.PRIVATE);
          }}
        />
        <Button
          icon={<IoEarthOutline />}
          backgroundColor={accessScope === "PUBLIC" ? "#e1e1e183" : "#FFFFFF"}
          text="Public"
          border={true}
          borderColor={accessScope === "PUBLIC" ? "#000000" : "#979797"}
          onClick={() => {
            setAccessScope("PUBLIC");
            handleUpdateScope(AccessStatusRoadmapEnum.PUBLIC);
          }}
        />
        <Button
          icon={<HiOutlineUserGroup />}
          backgroundColor={accessScope === "GROUP" ? "#e1e1e183" : "#FFFFFF"}
          text="Group"
          border={true}
          borderColor={accessScope === "GROUP" ? "#000000" : "#979797"}
          onClick={() => {
            setAccessScope("GROUP");
            handleUpdateScope(AccessStatusRoadmapEnum.GROUP);
          }}
        />
      </div>
      <div
        className="w-full h-[250px] mt-2 mb-2 border-1 bg-[#E1E1E145]
       border-gray-300 rounded-lg p-2 flex justify-center items-center"
      >
        {accessScope === "PUBLIC" ? (
          <PublicContent />
        ) : accessScope === "PRIVATE" ? (
          <PrivateContent />
        ) : (
          <GroupContent roadmapId={roadmapId} />
        )}
      </div>
      <div className="flex flex-row justify-between items-center">
        <Button
          icon={<MdInsertLink className="text-black" />}
          text="Copy link"
          border={true}
          textColor="#48CC62"
          rounded={12}
          onClick={() => {
            const currentUrl = window.location.href;
            navigator.clipboard
              .writeText(currentUrl)
              .then(() => {
                toast.success("Link copied to clipboard!");
              })
              .catch((err) => {
                console.error("Failed to copy: ", err);
              });
          }}
        />
      </div>
    </div>
  );
}

export default Access;
