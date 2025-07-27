import { BaseEdge, getStraightPath } from "@xyflow/react";

type StraightEdgeProps = {
  id: string;
  sourceX: number;
  sourceY: number;
  targetX: number;
  targetY: number;
};

export function StraightEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
}: StraightEdgeProps) {
  const [edgePath] = getStraightPath({
    sourceX,
    sourceY,
    targetX,
    targetY,
  });

  return (
    <>
      <BaseEdge id={id} path={edgePath} />
    </>
  );
}
