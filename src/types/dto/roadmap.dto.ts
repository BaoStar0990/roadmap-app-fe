import type { EdgeMarkerType } from "@xyflow/react";
import type { CSSProperties } from "react";
import type { Resource } from "../Node";

export type RoadmapResponse = {
  id: string;
  name: string;
  description?: string;
  nodes: NodeResponse[];
  edges: EdgeResponse[];
  scope: string;
  category: RoadmapCategory;
  ownerId: string;
  permission: string;
  imageUrl?: string;
};

export type CreateRoadmapRequest = {
  name: string;
  description: string;
  roadmapCategoryId: string;
};

export type NodeRequest = {
  nodeId: string;
  content?: string | undefined;
  label: string | undefined;
  trackingStatus?: string | undefined;
  nodeType?: string;
  resources?: Resource[];
  style: {
    position: {
      x: number | undefined;
      y: number | undefined;
    };
    measured: {
      width: number | undefined;
      height: number | undefined;
    };
    type: string | undefined;
    decoration: CSSProperties | undefined;
  };
};
export type EdgeRequest = {
  edgeId: string;
  source: string;
  target: string;
  style: {
    sourceHandle: string | null | undefined;
    targetHandle: string | null | undefined;
    type: string | undefined;
    animated: boolean | undefined;
    decoration: CSSProperties | undefined;
    markerEnd: EdgeMarkerType | undefined;
    markerStart: EdgeMarkerType | undefined;
    [key: string]: unknown;
  };
};
export type NodeResponse = {
  nodeId: string;
  content?: string | undefined;
  label: string | undefined;
  trackingStatus?: string | undefined;
  nodeType?: string;
  resources?: Resource[];
  style: {
    position: {
      x: number | undefined;
      y: number | undefined;
    };
    measured: {
      width: number | undefined;
      height: number | undefined;
    };
    type: string | undefined;
    decoration: CSSProperties | undefined;
  };
};

export type EdgeResponse = {
  edgeId: string;
  source: string;
  target: string;
  style: {
    sourceHandle: string | null | undefined;
    targetHandle: string | null | undefined;
    type: string | undefined;
    animated: boolean | undefined;
    decoration: CSSProperties | undefined;
    markerEnd: EdgeMarkerType | undefined;
    markerStart: EdgeMarkerType | undefined;
    [key: string]: unknown;
  };
};

export type RoadmapCategory = {
  id: string;
  name: string;
  description: string;
};

export type FileResponse = {
  originalFileName: string;
  url: string;
};

export type RoadmapTrackingProgressResponse = {
  roadmapId: string;
  nodeTrackingStatus: NodeTrackingResponse[];
};

export const NodeTrackingEnum = {
  PENDING: "PENDING",
  IN_PROGRESS: "IN_PROGRESS",
  DONE: "DONE",
  SKIP: "SKIP",
} as const;

export type NodeTracking =
  (typeof NodeTrackingEnum)[keyof typeof NodeTrackingEnum];

export type NodeTrackingResponse = {
  nodeId: string;
  trackingStatus: NodeTracking;
};
export type NodeTrackingUpdate = {
  nodeId: string;
  status: NodeTracking;
};

export const AccessStatusRoadmapEnum = {
  PRIVATE: "PRIVATE",
  PUBLIC: "PUBLIC",
  GROUP: "GROUP",
} as const;

export type AccessStatusRoadmap =
  (typeof AccessStatusRoadmapEnum)[keyof typeof AccessStatusRoadmapEnum];

export const AccessPermissionEnum = {
  VIEW: "VIEW",
  EDIT: "EDIT",
} as const;

export type AccessPermission =
  (typeof AccessPermissionEnum)[keyof typeof AccessPermissionEnum];

export type RoadmapAccessPermission = {
  userId: string;
  permission: AccessPermission;
};
