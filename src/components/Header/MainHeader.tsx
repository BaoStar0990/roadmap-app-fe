import { useState } from "react";
import { BsPerson } from "react-icons/bs";
import { FaBars, FaBell } from "react-icons/fa";
import { GiNetworkBars } from "react-icons/gi";
import { IoMdExit } from "react-icons/io";
import { MdOutlineMap } from "react-icons/md";
import { useNavigate } from "react-router-dom";
import { useAppDispatch, useAppSelector } from "../../store/hooks";
import { logout } from "../../store/slices/auth/userSlice";
import ActionDropdown from "../ActionDropdown/ActionDropdown";
import LeftMenu from "./LeftMenu";
import Navbar from "./Navbar";

function MainHeader() {
  const [openAccount, setOpenAccount] = useState(false);
  const [openLeftMenu, setOpenLeftMenu] = useState(false);
  const profile = useAppSelector((state) => state.auth.user.profile);

  const dispatch = useAppDispatch();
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
        await dispatch(logout());
        navigate("/auth");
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
