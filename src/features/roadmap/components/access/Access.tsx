import { CiLock } from "react-icons/ci";
import { HiOutlineUserGroup } from "react-icons/hi2";
import { IoCloseSharp, IoEarthOutline } from "react-icons/io5";
import { MdInsertLink } from "react-icons/md";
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
    <div className="bg-white rounded-2xl p-6 flex flex-col w-[560px] gap-5 shadow-2xl">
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
      
      {/* Header */}
      <div className="flex flex-row justify-between items-start">
        <div>
          <h2 className="text-xl font-semibold text-gray-800">Sharing roadmap</h2>
          <p className="text-gray-500 text-sm mt-1">
            Pick and modify who can access this roadmap
          </p>
        </div>
        <button
          onClick={() => setOpen(false)}
          className="p-2 rounded-lg hover:bg-gray-100 transition-colors"
        >
          <IoCloseSharp className="w-5 h-5 text-gray-500" />
        </button>
      </div>
      
      {/* Scope Buttons */}
      <div className="flex flex-row gap-3">
        <button
          onClick={() => {
            setAccessScope("PRIVATE");
            handleUpdateScope(AccessStatusRoadmapEnum.PRIVATE);
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 transition-all duration-200 ${
            accessScope === "PRIVATE"
              ? "border-purple-500 bg-purple-50 text-purple-700"
              : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50"
          }`}
        >
          <CiLock className="w-5 h-5" />
          <span className="font-medium text-sm">Only me</span>
        </button>
        <button
          onClick={() => {
            setAccessScope("PUBLIC");
            handleUpdateScope(AccessStatusRoadmapEnum.PUBLIC);
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 transition-all duration-200 ${
            accessScope === "PUBLIC"
              ? "border-green-500 bg-green-50 text-green-700"
              : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50"
          }`}
        >
          <IoEarthOutline className="w-5 h-5" />
          <span className="font-medium text-sm">Public</span>
        </button>
        <button
          onClick={() => {
            setAccessScope("GROUP");
            handleUpdateScope(AccessStatusRoadmapEnum.GROUP);
          }}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 transition-all duration-200 ${
            accessScope === "GROUP"
              ? "border-blue-500 bg-blue-50 text-blue-700"
              : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:bg-gray-50"
          }`}
        >
          <HiOutlineUserGroup className="w-5 h-5" />
          <span className="font-medium text-sm">Group</span>
        </button>
      </div>
      
      {/* Content Area */}
      <div className="w-full h-[250px] bg-gray-50 border border-gray-200 rounded-xl p-4 flex justify-center items-center">
        {accessScope === "PUBLIC" ? (
          <PublicContent />
        ) : accessScope === "PRIVATE" ? (
          <PrivateContent />
        ) : (
          <GroupContent roadmapId={roadmapId} />
        )}
      </div>
      
      {/* Footer */}
      <div className="flex flex-row justify-between items-center pt-2">
        <button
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
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <MdInsertLink className="w-5 h-5" />
          <span className="font-medium text-sm text-green-600">Copy link</span>
        </button>
        <button
          onClick={() => setOpen(false)}
          className="px-6 py-2.5 bg-gray-800 text-white font-medium text-sm rounded-xl hover:bg-gray-900 transition-colors"
        >
          Done
        </button>
      </div>
    </div>
  );
}

export default Access;
