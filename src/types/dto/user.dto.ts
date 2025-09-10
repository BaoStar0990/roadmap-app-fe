export type UserResponse = {
  id: string;
  username: string;
  email: string;
  firstName: string;
  lastName: string;
  gender: "FEMALE" | "MALE" | "OTHER";
  avatar: string | null;
  status: "ACTIVE" | "BANED" | "REMOVED";
  role: "STUDENT" | "TEACHER";
};

export type RegisterRequest = {
  firstName: string;
  lastName: string;
  email: string;
  role: "STUDENT" | "TEACHER";
  gender: "MALE" | "FEMALE" | "OTHER";
  username: string;
  password: string;
};
