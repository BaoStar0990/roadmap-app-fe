import type { Edge, EdgeChange, Node, NodeChange } from "@xyflow/react";
import type {
  EdgeResponse,
  NodeRequest,
  NodeResponse,
} from "../../../types/dto/roadmap.dto";
import type { Resource } from "../../../types/Node";

export function convertToTopic(response: NodeResponse): Node {
  return {
    id: response.nodeId,
    position: response.style.position,
    type: response.style.type,
    data: {
      label: response.label,
      content: response.content,
      resources: response.resources,
      type: response.nodeType,
      trackingStatus: response.trackingStatus,
    },
    style: response.style?.decoration,
    measured: response.style.measured,
  } as Node;
}

export function convertToTopics(response: NodeResponse[]): Node[] {
  return response.map((n: NodeResponse) => convertToTopic(n));
}

export function convertToEdge(response: EdgeResponse): Edge {
  return {
    id: response.edgeId,
    source: response.source,
    sourceHandle: response.style.sourceHandle,
    target: response.target,
    targetHandle: response.style.targetHandle,
    type: response.style.type,
    animated: response.style.animated,
    style: response.style?.decoration,
    markerEnd: response.style?.markerEnd,
    markerStart: response.style?.markerStart,
  };
}

export function convertToEdges(response: EdgeResponse[]): Edge[] {
  return response.map((n: EdgeResponse) => convertToEdge(n));
}

export function convertToNodeRequest(request: Node): NodeRequest {
  return {
    nodeId: request.id,
    content: request.data?.content as string | undefined,
    label: request.data?.label as string | undefined,
    trackingStatus: request.data?.trackingStatus as string | undefined,
    nodeType: request.data?.type as string,
    resources: request.data?.resources as Resource[] | undefined,
    style: {
      position: request.position,
      measured: {
        width: request.measured?.width,
        height: request.measured?.height,
      },
      type: request.type,
      decoration: request.style,
    },
  };
}

export function convertToEdgeRequest(request: Edge): EdgeResponse {
  return {
    edgeId: request.id,
    source: request.source,
    target: request.target,
    style: {
      sourceHandle: request.sourceHandle,
      targetHandle: request.targetHandle,
      type: request.type,
      animated: request.animated,
      decoration: request.style,
      markerEnd: request.markerEnd,
      markerStart: request.markerStart,
    },
  };
}

const validTypes = [
  "remove",
  "update",
  "select",
  "position",
  "dimensions",
  "replace",
] as const;

export function convertEdgeChangesToEdges(
  changes: EdgeChange[],
  currentEdges: Edge[]
): Edge[] {
  return changes
    .map((change) => {
      if ("item" in change && change.type === "add") {
        console.log("add edge");
        return change.item;
      }

      if (validTypes.includes(change.type)) {
        console.log("change edge");
        const found = currentEdges.find((e) => e.id === change.id);
        if (found) return found;
      }

      return null;
    })
    .filter((e): e is Edge => e !== null);
}

export function convertNodeChangesToNodes(
  changes: NodeChange[],
  currentNodes: Node[]
): Node[] {
  return changes
    .map((change) => {
      if ("item" in change && change.type === "add") {
        console.log("add node");
        return change.item;
      }

      if (validTypes.includes(change.type)) {
        console.log("change node");
        const found = currentNodes.find((n) => n.id === change.id);
        if (found) return found;
      }

      return null;
    })
    .filter((n): n is Node => n !== null);
}

export function dataURLtoFile(dataUrl: string, filename: string): File {
  const arr = dataUrl.split(",");
  const mime = arr[0].match(/:(.*?);/)![1];
  const bstr = atob(arr[1]);
  let n = bstr.length;
  const u8arr = new Uint8Array(n);

  while (n--) {
    u8arr[n] = bstr.charCodeAt(n);
  }

  return new File([u8arr], filename, { type: mime });
}
