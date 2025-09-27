import { HiOutlineUserGroup } from "react-icons/hi2";

function GroupContent() {
  return (
    <div className="flex flex-col items-center justify-start gap-y-2 h-full">
      <HiOutlineUserGroup className="w-[24px] h-[24px]" />
      <p>Enter email to add people to this roadmap</p>
      <input
        type="email"
        className="border border-2 rounded-[10px] p-2 w-full h-[33px]"
      />
      <div>Those who have access</div>
      <div className="flex flex-col gap-1 shink p-2 border border-2 rounded-[10px] w-full h-[75px] overflow-auto">
        <div className="flex flex-row justify-center items-center p-2 gap-2 h-full">
          <img
            className="rounded-full w-full h-full"
            src="/images/avatar.jpg"
          />
          <div className="flex flex-col gap-0">
            <p className="text-sm font-bold">22110156@student.hcmute.edu.vn</p>
            <p className="text-xs">22110156@student.hcmute.edu.vn</p>
          </div>
        </div>
        <div className="flex flex-row justify-center items-center p-2 gap-2 h-full">
          <img
            className="rounded-full w-full h-full"
            src="/images/avatar.jpg"
          />
          <div className="flex flex-col gap-0">
            <p className="text-sm font-bold">22110156@student.hcmute.edu.vn</p>
            <p className="text-xs">22110156@student.hcmute.edu.vn</p>
          </div>
        </div>
        <div className="flex flex-row justify-center items-center p-2 gap-2 h-full">
          <img
            className="rounded-full w-full h-full"
            src="/images/avatar.jpg"
          />
          <div className="flex flex-col gap-0">
            <p className="text-sm font-bold">22110156@student.hcmute.edu.vn</p>
            <p className="text-xs">22110156@student.hcmute.edu.vn</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default GroupContent;
