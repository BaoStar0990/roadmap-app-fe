import { useEffect, useState } from "react";
import { BsPerson } from "react-icons/bs";
import { GiNetworkBars } from "react-icons/gi";
import { IoMdExit } from "react-icons/io";
import { MdOutlineMap } from "react-icons/md";
import { useNavigate, useParams } from "react-router-dom";
import { authenticateService } from "../services/authenticate.service";
import { StorageKeys } from "../../../constants/storage-key";
import MenuItem from "./components/MenuItem";
import Profile from "./Profile";
import Roadmaps from "./Roadmaps";
import Activity from "./Activity";

const AccountSections = {
  PROFILE: "profile",
  ROADMAPS: "roadmaps",
  ACTIVITY: "activity",
  LOGOUT: "log-out",
} as const;

type AccountSections = (typeof AccountSections)[keyof typeof AccountSections];

// config menu items
const menuItems = [
  {
    key: AccountSections.PROFILE,
    label: "Profile",
    icon: <BsPerson />,
  },
  {
    key: AccountSections.ACTIVITY,
    label: "Activity",
    icon: <GiNetworkBars />,
  },
  {
    key: AccountSections.ROADMAPS,
    label: "Roadmaps",
    icon: <MdOutlineMap />,
  },
  {
    key: AccountSections.LOGOUT,
    label: "Log out",
    icon: <IoMdExit />,
  },
];

function Account() {
  const navigate = useNavigate();
  const { session } = useParams<{ session: AccountSections }>();

  // State quản lý content đang active
  const [content, setContent] = useState<AccountSections>(
    session || AccountSections.PROFILE
  );

  const handleLogout = async () => {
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
  };

  // Xử lý khi click vào menu
  const handleChangeContent = (section: AccountSections) => {
    setContent(section);
    navigate(`/account/${section}`);
  };

  // Khi URL param thay đổi, đồng bộ content
  useEffect(() => {
    if (session && Object.values(AccountSections).includes(session)) {
      setContent(session);
    }
  }, [session]);

  useEffect(() => {
    if (content === AccountSections.LOGOUT) {
      handleLogout();
    }
  }, [content]);

  return (
    <div className="flex flex-row bg-white gap-8 h-screen lg:px-90 md:px-40 sm:px-5 flex-wrap py-8">
      {/* Sidebar */}
      <div className="flex min-w-[200px] flex-col items-start border-r border-gray-200">
        {menuItems.map((item) => (
          <MenuItem
            key={item.key}
            isClicked={content === item.key}
            onClick={() => handleChangeContent(item.key)}
            icon={item.icon}
            label={item.label}
          />
        ))}
      </div>

      {/* Content */}
      <div className="flex-1">
        {content === AccountSections.PROFILE && <Profile />}
        {content === AccountSections.ROADMAPS && <Roadmaps />}
        {content === AccountSections.ACTIVITY && <Activity />}
        {content === AccountSections.LOGOUT && <div>Log out</div>}
      </div>
    </div>
  );
}

export default Account;
