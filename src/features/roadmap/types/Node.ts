import type { Node } from "@xyflow/react";

export type NodeData = {
  label?: string;
  content?: string;
  status?: NodeStatus;
  styles?: StyleNode;
  [key: string]: unknown;
};
export interface StyleNode {
  backgroundColor?: string;
  color?: string;
  borderColor?: string;
  borderWidth?: string;
  borderRadius?: string;
  padding?: string;
  fontSize?: string;
  fontWeight?: string;
  [key: string]: unknown;
}

export const NodeStatus = {
  PENDING: "pending",
  IN_PROGRESS: "in-progress",
  DONE: "done",
  SKIP: "skip",
} as const;

export type NodeStatus = (typeof NodeStatus)[keyof typeof NodeStatus];

export type Topic = Node<NodeData>;
