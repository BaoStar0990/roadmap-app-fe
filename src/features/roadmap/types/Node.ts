import type { Node } from "@xyflow/react";

export type NodeData = {
  label?: string;
  content?: NodeContent;
  onLabelChange?: (id: string, newLabel: string) => void;
  onContentChange?: (id: string, newContent: NodeContent) => void;
  onBgColorChange?: (id: string, newBgColor: string) => void;
  onBorderColorChange?: (id: string, newBorderColor: string) => void;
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

export type Topic = Node<NodeData>;
