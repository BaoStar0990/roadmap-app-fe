import { useContext } from "react";
import UserContext from "../UserContext";

export function useApi() {
  return useContext(UserContext);
}
