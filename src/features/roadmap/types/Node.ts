import type { Node } from "@xyflow/react";

export interface NodeData {
  label?: string;
  content?: NodeContent;
  onChange?: (id: string, newLabel: string) => void;
  onClick?: (selected: boolean, content: string) => void;
  [key: string]: unknown;
}

export interface NodeContent {
  data?: string;
  status?: NodeStatus;
}

export const NodeStatus = {
  PENDING: "pending",
  IN_PROGRESS: "in-progress",
  DONE: "done",
  SKIP: "skip",
} as const;

export type NodeStatus = (typeof NodeStatus)[keyof typeof NodeStatus];

export type RoadmapNode = Node<NodeData>;
