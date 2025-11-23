import { useEffect, useState } from "react";
import type {
  AccessPermission,
  RoadmapAccessPermission,
} from "../../../../types/dto/roadmap.dto";
import type { UserEmailResponse } from "../../../../types/dto/user.dto";
import { userService } from "../../../auth/services/user.service";
import { RoadmapService } from "../../services/roadmap.service";
import { CiTrash } from "react-icons/ci";

type UserAccessPermission = {
  userId: string;
  email: string;
  name: string;
  avatar?: string | undefined;
  permission: AccessPermission | null;
};

function GroupContent({ roadmapId }: { roadmapId: string }) {
  const [query, setQuery] = useState("");
  const [filtered, setFiltered] = useState<UserEmailResponse[]>([]);
  const [permission, setPermission] = useState<UserAccessPermission[]>([]);

  const [modalOpen, setModalOpen] = useState(false);
  const [modalUser, setModalUser] = useState<UserEmailResponse | null>(null);
  const [modalPermission, setModalPermission] =
    useState<AccessPermission | null>(null);

  // fetch initial permissions + user info
  useEffect(() => {
    const getRoadmapPermission = async () => {
      try {
        const perRes = await RoadmapService.getRoadmapPermission(roadmapId);
        const userIds = perRes.result?.map((p) => p.userId) ?? [];

        const selectedRes = await userService.getUsersBulk({ userIds });
        const permissionMap = new Map(
          perRes.result?.map((p) => [p.userId, p.permission]) ?? []
        );

        const pers =
          (selectedRes.result ?? []).map((user) => ({
            userId: user.userId,
            email: user.email,
            name: user.name,
            avatar: user?.avatar || undefined,
            permission: (permissionMap.get(user.userId) ??
              null) as AccessPermission | null,
          })) ?? [];

        setPermission(pers);
      } catch (err) {
        console.log(err);
      }
    };
    getRoadmapPermission();
  }, [roadmapId]);

  // search
  const handleChangeInput = async (email: string) => {
    try {
      setQuery(email);
      if (!email) {
        setFiltered([]);
        return;
      }
      const response = await userService.getEmailsOfUser(email);
      setFiltered(response.result?.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  // when click a suggestion, open modal to choose permission
  const handleSelect = (user: UserEmailResponse) => {
    setModalUser(user);
    const exist = permission.find((p) => p.userId === user.userId);
    setModalPermission(exist?.permission as AccessPermission);
    setModalOpen(true);
    setQuery("");
    setFiltered([]);
  };

  // when click an existing member in the list -> open modal to edit
  const handleEditExisting = (u: UserAccessPermission) => {
    setModalUser({
      userId: u.userId,
      email: u.email,
      name: u.name,
      avatar: u.avatar,
    });
    setModalPermission(u.permission as AccessPermission);
    setModalOpen(true);
  };

  // call API to add/update permission, then update local state
  const handleSavePermission = async () => {
    if (!modalUser) return;
    const userId = modalUser.userId;
    const permissionValue = (modalPermission as AccessPermission) ?? "VIEW";

    if (!permissionValue) return;
    try {
      await RoadmapService.addRoadMapPermission(roadmapId, {
        userId,
        permission: permissionValue as AccessPermission,
      } as RoadmapAccessPermission);

      // optimistic update local state
      setPermission((prev) => {
        const exists = prev.find((p) => p.userId === userId);
        const next: UserAccessPermission = {
          userId,
          email: modalUser.email,
          name: modalUser.name,
          avatar: modalUser.avatar,
          permission: permissionValue,
        };
        if (exists) {
          return prev.map((p) => (p.userId === userId ? next : p));
        } else {
          return [next, ...prev];
        }
      });

      setModalOpen(false);
      setModalUser(null);
      setModalPermission(null);
    } catch (err) {
      console.log("Failed to update permission:", err);
    }
  };

  const handleRemovePermission = async (userId: string) => {
    try {
      await RoadmapService.removeRoadmapPermission(roadmapId, userId);

      // optimistic update local state
      setPermission((prev) => {
        return prev.filter((p) => p.userId !== userId);
      });
    } catch (err) {
      console.log("Failed to update permission:", err);
    }
  };
  return (
    <div className="flex flex-col items-center justify-start gap-y-2 h-full w-full relative">
      <p>Enter email to add people to this roadmap</p>

      {/* Input box */}
      <input
        type="email"
        value={query}
        onChange={(e) => handleChangeInput(e.target.value)}
        className="border border-2 rounded-[10px] p-2 w-full h-[33px]"
        placeholder="Enter email..."
        onBlur={() => {
          // small timeout to allow click on suggestion
          setTimeout(() => setFiltered([]), 150);
        }}
      />

      {/* Dropdown suggestions */}
      {filtered.length > 0 && (
        <div className="absolute top-[125px] w-full bg-white border border-gray-300 rounded-lg shadow-md max-h-[150px] overflow-auto z-20">
          {filtered.map((user) => (
            <div
              key={user.email}
              onClick={() => handleSelect(user)}
              className="p-2 hover:bg-gray-100 cursor-pointer flex items-center gap-2"
            >
              <img
                className="rounded-full w-8 h-8"
                src={user?.avatar ?? "/images/avatar.jpg"}
                alt=""
              />
              <div>
                <p className="font-semibold text-sm">{user.name}</p>
                <p className="text-xs">{user.email}</p>
              </div>
            </div>
          ))}
        </div>
      )}

      <div className="mt-2 w-full text-left font-semibold">
        Those who have access
      </div>

      {/* Selected list */}
      <div className="flex flex-col gap-1 shrink p-2 border border-2 rounded-[10px] w-full h-[160px] overflow-auto">
        {permission.map((u) => (
          <div
            key={u.email}
            className="flex flex-row items-center p-2 gap-2 border-b last:border-none hover:bg-gray-50"
          >
            <img
              className="rounded-full w-8 h-8"
              src={u?.avatar ?? "/images/avatar.jpg"}
            />
            <div className="flex flex-col">
              <p className="text-sm font-bold">{u.name}</p>
              <p className="text-xs">{u.email}</p>
            </div>
            <div
              className="ml-auto text-xs px-2 py-1 rounded hover:bg-gray-200 cursor-pointer"
              onClick={() => handleEditExisting(u)}
            >
              {u.permission ?? "None"}
            </div>
            <CiTrash
              className="w-[24px] h-[24px] text-red-500 cursor-pointer 
             transition-transform duration-200 
             hover:scale-120 hover:rotate-12"
              onClick={() => handleRemovePermission(u.userId)}
            />
          </div>
        ))}
      </div>

      {/* Modal */}
      {modalOpen && modalUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center">
          <div
            className="absolute inset-0 bg-black/40"
            onClick={() => {
              setModalOpen(false);
              setModalUser(null);
              setModalPermission(null);
            }}
          />

          <div className="relative bg-white rounded-lg shadow-lg w-[90%] max-w-md p-4 z-10">
            <div className="flex items-center gap-3">
              <img
                className="rounded-full w-12 h-12"
                src={modalUser.avatar ?? "/images/avatar.jpg"}
                alt={modalUser.name}
              />
              <div>
                <h3 className="font-semibold">{modalUser.name}</h3>
                <p className="text-sm text-gray-600">{modalUser.email}</p>
              </div>
            </div>

            <div className="mt-4">
              <label className="block text-sm font-medium mb-1">Quyền</label>
              <select
                value={modalPermission ?? "VIEW"}
                onChange={(e) =>
                  setModalPermission(e.target.value as AccessPermission)
                }
                className="w-full border rounded px-3 py-2 focus:outline-none focus:ring"
              >
                <option value="VIEW">View</option>
                <option value="EDIT">Edit</option>
              </select>
            </div>

            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={() => {
                  setModalOpen(false);
                  setModalUser(null);
                  setModalPermission(null);
                }}
                className="px-3 py-1 rounded border"
              >
                Hủy
              </button>
              <button
                onClick={handleSavePermission}
                className="px-4 py-1 rounded bg-blue-600 text-white"
              >
                Lưu
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default GroupContent;
