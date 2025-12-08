import type { UserResponse } from "./user.dto";

export interface CommentResponse {
  status: "ACTIVE" | "INACTIVE"; // you can adjust based on allowed statuses
  id: string;
  createdDate: number; // timestamp in milliseconds
  updatedDate: number;
  createdBy: string;
  content: string;
  locationIP: string;
  totalReactions: number;
  creator?: UserResponse | null | undefined;
}
