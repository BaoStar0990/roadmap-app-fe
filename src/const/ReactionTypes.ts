export interface Reaction {
  emoji: string | null | undefined;
  label: string | null;
  feedId?: string;
  reactionId?: string;
}

export const reactions: Reaction[] = [
  { emoji: "❤️", label: "LOVE" },
  { emoji: "😂", label: "LAUGH" },
  { emoji: "😢", label: "SAD" },
  { emoji: "😮", label: "SHOCK" },
  { emoji: "😡", label: "ANGRY" },
  { emoji: "👍", label: "LIKE" },
]

export function getReactionFrom(label: string){
  return reactions.find(r => r.label === label)
}
