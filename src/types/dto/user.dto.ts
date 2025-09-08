export type UserResponse = {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: "FEMALE" | "MALE" | "OTHER";
  avatar: string | null;
  status: "ACTIVE" | "BANED" | "REMOVED";
};
