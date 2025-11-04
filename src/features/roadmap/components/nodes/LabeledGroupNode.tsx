import { type NodeProps } from "@xyflow/react";
import { forwardRef } from "react";
import type { NodeData } from "../../../../types/Node";
import { cn } from "../../utils/tailwind-merge";

/* GROUP NODE -------------------------------------------------------------- */

export type GroupNodeProps = Partial<NodeProps> & {
  data?: NodeData;
};

export const GroupNode = forwardRef<HTMLDivElement, GroupNodeProps>(
  ({ data, ...props }, ref) => {
    return (
      <div
        ref={ref}
        style={{ width: props.width ?? 380, height: props.height ?? 200 }}
        className={cn(
          "relative h-full w-full rounded-lg border border-gray-400 bg-transparent"
        )}
        {...props}
      >
        {data?.label && (
          <div
            className={cn(
              "absolute -top-5 left-0 inline-block px-1 text-xs font-medium text-gray-800"
            )}
          >
            {data.label}
          </div>
        )}
      </div>
    );
  }
);

GroupNode.displayName = "GroupNode";
