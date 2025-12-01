import { useEffect, useState } from "react";
import { BsPerson } from "react-icons/bs";
import { GiNetworkBars } from "react-icons/gi";
import { IoMdExit } from "react-icons/io";
import { MdOutlineMap } from "react-icons/md";
import { useNavigate, useParams } from "react-router-dom";
import Activity from "./Activity";
import MenuItem from "./components/MenuItem";
import ConfirmDialog from "./components/ConfirmDialog";
import Profile from "./Profile";
import Roadmaps from "./Roadmaps";
import { useAppDispatch } from "../../../store/hooks";
import { logout } from "../../../store/slices/auth/userSlice";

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
  const dispatch = useAppDispatch();

  const { session } = useParams<{ session: AccountSections }>();

  const [content, setContent] = useState<AccountSections>(
    session || AccountSections.PROFILE
  );
  const [showLogoutConfirm, setShowLogoutConfirm] = useState(false);

  const handleLogout = async () => {
    await dispatch(logout());
    navigate("/auth");
  };

  const handleChangeContent = (section: AccountSections) => {
    if (section === AccountSections.LOGOUT) {
      setShowLogoutConfirm(true);
      return;
    }
    setContent(section);
    navigate(`/account/${section}`);
  };

  // Khi URL param thay đổi, đồng bộ content
  useEffect(() => {
    if (session && Object.values(AccountSections).includes(session)) {
      setContent(session);
    }
  }, [session]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100">
      <div className="flex flex-row gap-0 lg:px-40 md:px-20 sm:px-5 py-8">
        {/* Sidebar */}
        <div className="flex min-w-[240px] flex-col items-start bg-white rounded-2xl shadow-sm border border-gray-200/50 p-4 h-fit sticky top-8">
          <div className="w-full mb-4 pb-4 border-b border-gray-100">
            <h2 className="text-lg font-bold text-gray-800">
              Account Settings
            </h2>
            <p className="text-xs text-gray-500 mt-1">Manage your profile</p>
          </div>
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
        <div className="flex-1 ml-8">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-200/50 p-8">
            {content === AccountSections.PROFILE && <Profile />}
            {content === AccountSections.ROADMAPS && <Roadmaps />}
            {content === AccountSections.ACTIVITY && <Activity />}
          </div>
        </div>
      </div>

      <ConfirmDialog
        isOpen={showLogoutConfirm}
        title="Confirm Logout"
        message="Are you sure you want to log out?"
        onConfirm={handleLogout}
        onCancel={() => setShowLogoutConfirm(false)}
        confirmText="OK"
        cancelText="Cancel"
      />
    </div>
  );
}

export default Account;
