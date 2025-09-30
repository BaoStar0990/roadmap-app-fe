export type NodeData = {
  label?: string;
  content?: string;
  status?: NodeStatus;
  type?: string;
  [key: string]: unknown;
};

export const NodeStatus = {
  PENDING: "pending",
  IN_PROGRESS: "in-progress",
  DONE: "done",
  SKIP: "skip",
} as const;

export type NodeStatus = (typeof NodeStatus)[keyof typeof NodeStatus];
