import { useState } from "react";
import { HiOutlineUserGroup } from "react-icons/hi2";
import { userService } from "../../../auth/services/user.service";
import type { UserEmailResponse } from "../../../../types/dto/user.dto";

function GroupContent() {
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<UserEmailResponse[]>([]);
  const [filtered, setFiltered] = useState<UserEmailResponse[]>([]);

  const handleSelect = (user: UserEmailResponse) => {
    if (!selected.some((s) => s.email === user.email)) {
      setSelected([...selected, user]);
    }
    setQuery("");
  };
  const handleChangeInput = async (email: string) => {
    try {
      setQuery(email);
      const response = await userService.getEmailsOfUser(email);
      setFiltered(response.result?.data || []);
    } catch (err) {
      console.log(err);
    }
  };

  return (
    <div className="flex flex-col items-center justify-start gap-y-2 h-full w-full relative">
      <HiOutlineUserGroup className="w-[24px] h-[24px]" />

      <p>Enter email to add people to this roadmap</p>

      {/* Input box */}
      <input
        type="email"
        value={query}
        onChange={(e) => handleChangeInput(e.target.value)}
        className="border border-2 rounded-[10px] p-2 w-full h-[33px]"
        placeholder="Enter email..."
      />

      {/* Dropdown suggestions */}
      {query && (
        <div className="absolute top-[125px] w-full bg-white border border-gray-300 rounded-lg shadow-md max-h-[150px] overflow-auto z-20">
          {filtered.length > 0 ? (
            filtered.map((user) => (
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
            ))
          ) : (
            <p className="text-sm p-2 text-gray-500">No results found</p>
          )}
        </div>
      )}

      <div>Those who have access</div>

      {/* Selected list */}
      <div className="flex flex-col gap-1 shink p-2 border border-2 rounded-[10px] w-full h-[100px] overflow-auto">
        {selected.map((u) => (
          <div
            key={u.email}
            className="flex flex-row items-center p-2 gap-2 border-b last:border-none"
          >
            <img
              className="rounded-full w-8 h-8"
              src={u?.avatar ?? "/images/avatar.jpg"}
            />
            <div className="flex flex-col">
              <p className="text-sm font-bold">{u.name}</p>
              <p className="text-xs">{u.email}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default GroupContent;
