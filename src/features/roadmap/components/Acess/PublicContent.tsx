import { IoEarthOutline } from "react-icons/io5";

function PublicContent() {
  return (
    <div className="flex flex-col items-center justify-center">
      <IoEarthOutline className="w-[90px] h-[90px]" />
      <p>Any one with the link can access</p>
    </div>
  );
}

export default PublicContent;
