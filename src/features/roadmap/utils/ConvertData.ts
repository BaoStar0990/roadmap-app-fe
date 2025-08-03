import type { Topic } from "../types/Node";

export function convertToTopic(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  json: any
): Topic {
  return {
    id: json.id,
    position: json.position,
    type: json.type,
    data: {
      label: json.label,
      content: json.content,
      status: json.status,
    },
    measured: json.measured,
  } as Topic;
}

export function convertToTopics(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  json: any
): Topic[] {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return json.map((n: any) => convertToTopic(n));
}

export function convertToEdge(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  json: any
) {
  return {
    id: json.id,
    source: json.source,
    sourceHandle: json.sourceHandle,
    target: json.target,
    targetHandle: json.targetHandle,
    type: json.type,
    animated: false,
    style: json?.style,
    markerEnd: json?.markerEnd
  };
}

export function convertToEdges(
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  json: any
) {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return json.map((n: any) => convertToEdge(n));
}
