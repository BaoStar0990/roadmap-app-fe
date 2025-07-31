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
