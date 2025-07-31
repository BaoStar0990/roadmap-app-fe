import type { Node } from "@xyflow/react";

export type NodeData = {
  label?: string;
  content?: string;
  status?: NodeStatus;
  // onLabelChange?: (id: string, newLabel: string) => void;
  // onContentChange?: (id: string, newContent: string) => void;
  // onBgColorChange?: (id: string, newBgColor: string) => void;
  // onBorderColorChange?: (id: string, newBorderColor: string) => void;
  // onPositionChange?: (id: string, position: { x?: number; y?: number }) => void;
  // onMeasuredChange?: (id: string, measured: { w?: number; h?: number }) => void;
  // onUpdateNode: (id: string, updater: (node: Topic) => Node<Topic>) => void;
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
