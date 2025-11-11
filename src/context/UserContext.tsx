import { createContext } from "react";
import type { UserResponse } from "../types/dto/user.dto";

interface UserContextType {
  userInfo: UserResponse | undefined;
  loading: boolean;
}

const UserContext = createContext<UserContextType | null>(null);
export default UserContext;
