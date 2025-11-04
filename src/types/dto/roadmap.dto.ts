import type { EdgeMarkerType } from "@xyflow/react";
import type { CSSProperties } from "react";

export type RoadmapResponse = {
  id: string;
  name: string;
  description?: string;
  nodes: NodeResponse[];
  edges: EdgeResponse[];
  privileges: {
    [key: string]: boolean;
  };
  category: RoadmapCategory;
};

export type CreateRoadmapRequest = {
  name: string;
  description: string | null;
  roadmapCategoryId: string;
};

export type NodeRequest = {
  nodeId: string;
  content: string | undefined;
  label: string | undefined;
  trackingStatus?: string | undefined;
  type?: string;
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
  content: string | undefined;
  label: string | undefined;
  trackingStatus?: string | undefined;
  type?: string;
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
