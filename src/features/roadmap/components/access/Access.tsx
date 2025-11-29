import { CiLock } from "react-icons/ci";
import { HiOutlineUserGroup } from "react-icons/hi2";
import { IoCloseSharp, IoEarthOutline, IoCheckmarkCircle } from "react-icons/io5";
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

function Access({
  roadmapId,
  setOpen,
  scope,
  onScopeChange,
}: {
  roadmapId: string;
  setOpen: (open: boolean) => void;
  scope: string;
  onScopeChange?: (newScope: string) => void;
}) {
  const [accessScope, setAccessScope] = useState<string>(scope);
  const [isSaving, setIsSaving] = useState(false);
  const [saveStatus, setSaveStatus] = useState<'idle' | 'saved' | 'error'>('idle');
  const [copied, setCopied] = useState(false);

  const handleUpdateScope = (newScope: AccessStatusRoadmap) => {
    setIsSaving(true);
    setSaveStatus('idle');
    RoadmapService.updateScopeRoadmap(roadmapId, newScope)
      .then(() => {
        console.log("Success");
        setSaveStatus('saved');
        if (onScopeChange) {
          onScopeChange(newScope);
        }
        // Auto hide after 2s
        setTimeout(() => setSaveStatus('idle'), 2000);
      })
      .catch((e) => {
        console.log(e);
        setSaveStatus('error');
        setAccessScope(scope); // Revert
        setTimeout(() => setSaveStatus('idle'), 3000);
      })
      .finally(() => {
        setIsSaving(false);
      });
  };

  return (
    <div className="bg-white rounded-2xl p-6 flex flex-col w-[560px] gap-5 shadow-2xl">
      {/* Header */}
      <div className="flex flex-row justify-between items-start">
        <div>
          <div className="flex items-center gap-2">
            <h2 className="text-xl font-semibold text-gray-800">Sharing roadmap</h2>
            {/* Inline status indicator */}
            {isSaving && (
              <span className="text-xs text-gray-400 animate-pulse">Saving...</span>
            )}
            {saveStatus === 'saved' && (
              <span className="flex items-center gap-1 text-xs text-green-600">
                <IoCheckmarkCircle className="w-4 h-4" />
                Saved
              </span>
            )}
            {saveStatus === 'error' && (
              <span className="text-xs text-red-500">Failed to save</span>
            )}
          </div>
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
                setCopied(true);
                setTimeout(() => setCopied(false), 2000);
              })
              .catch((err) => {
                console.error("Failed to copy: ", err);
              });
          }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-gray-200 text-gray-600 hover:bg-gray-50 transition-colors"
        >
          <MdInsertLink className="w-5 h-5" />
          <span className={`font-medium text-sm ${copied ? 'text-green-600' : 'text-gray-600'}`}>
            {copied ? 'Copied!' : 'Copy link'}
          </span>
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
