import type { MarkerType } from "@xyflow/react";
import { useUpdateEdge } from "../../../hooks/userUpdateEdge";
import EdgeArrow from "./EdgeArrow";
import EdgeColor from "./EdgeColor";
import EdgePath from "./EdgePath";
import EdgeStroke from "./EdgeStroke";

type EdgeProp = {
    id: string
};

export default function EdgeProperties(prop: EdgeProp) {

    const updateEdge = useUpdateEdge();

    const handleEdgeColor = (color: string) => {
        updateEdge(prop.id, (edge) => ({
            ...edge,
            style: {
                stroke: color
            }
        }));
    };
    const handleEdgeStroke = (dashed: number) => {
        updateEdge(prop.id, (edge) => ({
            ...edge,
            style: {
                ...edge.style,
                strokeDasharray: dashed
            }
        }));
    };
    const handleEdgeType = (type: string) => {
        updateEdge(prop.id, (edge) => ({
            ...edge,
            type: type
        }));
    };
    const handleEdgeArrow = (arrow: string) => {
        updateEdge(prop.id, (edge) => ({
            ...edge,
            markerEnd: {
                type: arrow as MarkerType,
                width: 20,
                height: 20,
            }

        }));
    };

    return (<>
        <div className="flex flex-col gap-4">
            <div>
                <div className="font-thin text-sm text-gray-600 text-[14px]">LABEL</div>
                <input
                    // value={data.label}
                    // onChange={(e) =>
                    //     updateNode(id, (node) => ({
                    //         ...node,
                    //         data: {
                    //             ...node.data,
                    //             label: e.target.value,
                    //         },
                    //     }))
                    // }
                    className="w-full p-2 border border-gray-300 rounded-md mt-1"
                />
            </div>
            <div>
                <div className="font-thin text-sm text-gray-600 text-[14px]">
                    EDGE COLOR
                </div>
                <EdgeColor changeColor={handleEdgeColor} />
            </div>
            <div>
                <div className="font-thin text-sm text-gray-600 text-[14px]">
                    EDGE ARROW
                </div>
                <EdgeArrow changeArrow={handleEdgeArrow} />
            </div>
            <div>
                <div className="font-thin text-sm text-gray-600 text-[14px]">
                    STROKE STYLE
                </div>
                <EdgeStroke changeStroke={handleEdgeStroke} />
            </div>
            <div>
                <div className="font-thin text-sm text-gray-600 text-[14px]">
                    PATH
                </div>
                <EdgePath changeType={handleEdgeType} />
            </div>
        </div>
    </>)
}