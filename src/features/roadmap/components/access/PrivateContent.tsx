import { CiLock } from "react-icons/ci";

function PrivateContent() {
  return (
    <div className="flex flex-col items-center justify-center">
      <CiLock className="w-[90px] h-[90px] text-" />
      <p>Only you will able to be access</p>
    </div>
  );
}

export default PrivateContent;
