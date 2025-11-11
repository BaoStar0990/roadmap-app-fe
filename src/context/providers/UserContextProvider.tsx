import { useContext, useEffect, useState } from "react";
import UserContext from "../UserContext";
import { feedService } from "../../features/social-network/apis/feed.service";
import type { UserResponse } from "../../types/dto/user.dto";

export default function UserProvider({ children }: { children: React.ReactNode }) {

    const [userInfo, setUserInfo] = useState<UserResponse>();
    const [loading, setLoading] = useState<boolean>(true);

    useEffect(() => {
        (async () => {
            try {
                const userInfo = await feedService.getUserProfile();
                setUserInfo(userInfo.data.data!);
            } catch (error) {
                console.error("Failed to load posts", error);
            } finally {
                setLoading(false);
            }
        })()
    }, [])

    return (
        <UserContext.Provider value={{ userInfo, loading }}>
            {children}
        </UserContext.Provider>
    );
}

export function useApi() {
  return useContext(UserContext);
}
