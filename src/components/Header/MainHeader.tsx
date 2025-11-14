import { useState } from "react";
import Navbar from "./Navbar";
import { FaBars, FaBell } from "react-icons/fa";
import ActionDropdown from "../ActionDropdown/ActionDropdown";
import { BsPerson } from "react-icons/bs";
import { GiNetworkBars } from "react-icons/gi";
import { MdOutlineMap } from "react-icons/md";
import { IoMdExit } from "react-icons/io";
import { useNavigate } from "react-router-dom";
import { authenticateService } from "../../features/auth/services/authenticate.service";
import { StorageKeys } from "../../constants/storage-key";
import { useAppSelector } from "../../store/hooks";
import LeftMenu from "./LeftMenu";
function MainHeader() {
  const [openAccount, setOpenAccount] = useState(false);
  const [openLeftMenu, setOpenLeftMenu] = useState(false);

  const profile = useAppSelector((state) => state.auth.user.profile);

  const navigate = useNavigate();
  // ds các action trong dropdown
  const actionAccountItems = [
    {
      icon: <BsPerson className="w-[14px] h-[14px]" />,
      label: "Profile",
      onClick: () => {
        navigate("/account/profile");
      },
    },
    {
      icon: <GiNetworkBars className="w-[14px] h-[14px]" />,
      label: "Activity",
      onClick: () => {
        navigate("/account/activity");
      },
    },
    {
      icon: <MdOutlineMap className="w-[14px] h-[14px]" />,
      label: "Roadmaps",
      onClick: () => {
        navigate("/account/roadmaps");
      },
    },
    {
      icon: <IoMdExit className="w-[14px] h-[14px]" />,
      label: "Log out",
      onClick: async () => {
        try {
          console.log("Logging out...");
          // Gọi API logout
          await authenticateService.logout();
          // Xoá token khỏi localStorage
          localStorage.removeItem(StorageKeys.PROFILE);
          // Chuyển hướng về trang login
          navigate("/auth");
        } catch (error) {
          console.log("Logout error: ", error);
        }
      },
    },
  ];
  return (
    <div className="relative z-10 flex justify-between items-center lg:px-30 pt-10 p-4">
      {openAccount && (
        <div
          className="absolute w-screen h-screen z-199"
          onClick={() => setOpenAccount(false)}
        ></div>
      )}
      {/* Logo */}
      <div
        className="flex gap-3 items-center cursor-pointer"
        onClick={() => {
          navigate("/");
        }}
      >
        <img src="/images/logo-icon.png" className="w-[28px] h-auto" />
        <span className="text-white font-bold text-xl">Memap</span>
      </div>

      {/* Navbar - chỉ hiện trên lg */}
      <div className="hidden lg:block">
        <Navbar />
      </div>

      {/* Bell + Avatar trên lg */}
      {profile ? (
        <div className="relative hidden lg:flex gap-2 items-center">
          <FaBell className="cursor-pointer h-[18px] w-[18px] text-white" />

          <img
            className="cursor-pointer rounded-full w-[38px] h-[38px]"
            src={profile?.avatar ?? "/images/avatar.jpg"}
            alt="avatar"
            onClick={() => setOpenAccount(!openAccount)}
          />
          {/* Dropdown */}
          {openAccount && (
            <ActionDropdown isOpen={openAccount} items={actionAccountItems} />
          )}
        </div>
      ) : (
        <div className="relative hidden lg:flex gap-2 items-center"></div>
      )}

      {/* Hamburger menu - chỉ hiện trên md và sm */}
      <div className="lg:hidden flex items-center gap-4">
        {!openLeftMenu ? (
          <FaBars
            className="cursor-pointer h-[18px] w-[18px] text-white"
            onClick={() => setOpenLeftMenu(!openLeftMenu)}
          />
        ) : (
          <LeftMenu onOpen={setOpenLeftMenu} />
        )}
      </div>
    </div>
  );
}

export default MainHeader;
