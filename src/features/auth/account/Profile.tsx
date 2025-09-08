import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../../../store/hooks";
import { getprofile } from "../../../store/slices/auth/userSlice";

function Profile() {
  const dispatch = useAppDispatch();
  const { accessToken } = useAppSelector((state) => state.auth.user);

  useEffect(() => {
    const fetchProfile = async () => {
      if (accessToken) {
        await dispatch(getprofile());
      }
    };
    fetchProfile();
  }, [accessToken]);

  return <div>Profile</div>;
}

export default Profile;
