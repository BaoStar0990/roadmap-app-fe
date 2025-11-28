import type { MarkerType } from "@xyflow/react";
import { useUpdateEdge } from "../../../hooks/userUpdateEdge";
import EdgeArrow from "./EdgeArrow";
import EdgeColor from "./EdgeColor";
import EdgePath from "./EdgePath";
import EdgeStroke from "./EdgeStroke";
import EdgeWidth from "./EdgeWidth";
import { IoColorPaletteOutline } from "react-icons/io5";
import { TbArrowBigRight, TbLine, TbRoute, TbLineHeight } from "react-icons/tb";

type EdgeProp = {
  id: string;
};

export default function EdgeProperties(prop: EdgeProp) {
  const updateEdge = useUpdateEdge();

  const handleEdgeColor = (color: string) => {
    updateEdge(prop.id, (edge) => ({
      ...edge,
      style: {
        ...edge.style,
        stroke: color,
      },
    }));
  };
  const handleEdgeStroke = (dashed: number) => {
    updateEdge(prop.id, (edge) => ({
      ...edge,
      style: {
        ...edge.style,
        strokeDasharray: dashed,
      },
    }));
  };
  const handleEdgeWidth = (width: number) => {
    updateEdge(prop.id, (edge) => ({
      ...edge,
      style: {
        ...edge.style,
        strokeWidth: width,
      },
    }));
  };
  const handleEdgeType = (type: string) => {
    updateEdge(prop.id, (edge) => ({
      ...edge,
      type: type,
    }));
  };
  const handleEdgeArrow = (arrow: string) => {
    updateEdge(prop.id, (edge) => ({
      ...edge,
      markerEnd: {
        type: arrow as MarkerType,
        width: 20,
        height: 20,
      },
    }));
  };

  return (
    <div className="space-y-4">
      {/* Edge Color Section */}
      <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
        <div className="flex items-center gap-2 mb-3">
          <div className="bg-gradient-to-br from-pink-500 to-rose-500 p-1.5 rounded-lg">
            <IoColorPaletteOutline className="text-white text-sm" />
          </div>
          <span className="font-medium text-gray-700 text-sm">Edge Color</span>
        </div>
        <EdgeColor changeColor={handleEdgeColor} />
      </div>

      {/* Edge Width Section */}
      <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
        <div className="flex items-center gap-2 mb-3">
          <div className="bg-gradient-to-br from-violet-500 to-purple-500 p-1.5 rounded-lg">
            <TbLineHeight className="text-white text-sm" />
          </div>
          <span className="font-medium text-gray-700 text-sm">Edge Width</span>
        </div>
        <EdgeWidth changeWidth={handleEdgeWidth} />
      </div>

      {/* Edge Arrow Section */}
      <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
        <div className="flex items-center gap-2 mb-3">
          <div className="bg-gradient-to-br from-blue-500 to-indigo-500 p-1.5 rounded-lg">
            <TbArrowBigRight className="text-white text-sm" />
          </div>
          <span className="font-medium text-gray-700 text-sm">Arrow Style</span>
        </div>
        <EdgeArrow changeArrow={handleEdgeArrow} />
      </div>

      {/* Stroke Style Section */}
      <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
        <div className="flex items-center gap-2 mb-3">
          <div className="bg-gradient-to-br from-emerald-500 to-teal-500 p-1.5 rounded-lg">
            <TbLine className="text-white text-sm" />
          </div>
          <span className="font-medium text-gray-700 text-sm">Stroke Style</span>
        </div>
        <EdgeStroke changeStroke={handleEdgeStroke} />
      </div>

      {/* Path Type Section */}
      <div className="bg-white rounded-xl p-4 border border-gray-200 shadow-sm hover:shadow-md transition-shadow duration-200">
        <div className="flex items-center gap-2 mb-3">
          <div className="bg-gradient-to-br from-amber-500 to-orange-500 p-1.5 rounded-lg">
            <TbRoute className="text-white text-sm" />
          </div>
          <span className="font-medium text-gray-700 text-sm">Path Type</span>
        </div>
        <EdgePath changeType={handleEdgeType} />
      </div>
    </div>
  );
}
