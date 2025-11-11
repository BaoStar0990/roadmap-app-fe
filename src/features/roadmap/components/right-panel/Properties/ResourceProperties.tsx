import type { XYPosition } from "@xyflow/react";
import { useEffect, useState, type CSSProperties } from "react";
import { useAppSelector } from "../../../../../store/hooks";
import type { NodeData, Resource } from "../../../../../types/Node";
import { useUpdateNode } from "../../../hooks/useUpdateNode";
import { RoadmapService } from "../../../services/roadmap.service";
import BackgroundNode from "./BackgroundNode";
import BorderNode from "./BorderNode";
import AddResourceModal, {
  type ResourceResult,
} from "./components/AddResource";
import TextAlign from "./components/TextAlign";
import TextColor from "./components/TextColor";
import Dimension from "./Dimension";
import TextSize from "./TextSize";

interface PropertiesProps {
  id: string;
  data: NodeData;
  position: XYPosition;
  measured?: { width?: number; height?: number };
  style: CSSProperties | undefined;
}

function ResourceProperties({
  id,
  data,
  position,
  measured,
  style,
}: PropertiesProps) {
  const updateNode = useUpdateNode();
  const roadmapId = useAppSelector((state) => state.roadmap.editor.roadmapId);
  const [tempLabel, setTempLabel] = useState(data?.label ?? "");
  const [prevLabel, setPreLabel] = useState(data?.label ?? "");

  const [openResource, setOpenResource] = useState(false);

  const handlePositionChange = (position: { x: number; y: number }) => {
    updateNode(id, (node) => ({
      ...node,
      position: {
        x: position.x ?? node.position.x,
        y: position.y ?? node.position.y,
      },
    }));
  };

  const handleSetBgColor = (color: string) => {
    console.log("background-node: ", color);
    updateNode(id, (node) => ({
      ...node,
      style: {
        ...node.style,
        backgroundColor: color,
      },
    }));
  };
  const handleSetBorderColor = (color: string) => {
    updateNode(id, (node) => ({
      ...node,
      style: {
        ...node.style,
        borderColor: color,
      },
    }));
  };
  const handleSetTextSize = (size: string | number) => {
    updateNode(id, (node) => ({
      ...node,
      style: {
        ...node.style,
        fontSize: size,
      },
    }));
  };
  const handleSetTextAlign = (
    align: "left" | "center" | "right" | "justify"
  ) => {
    updateNode(id, (node) => ({
      ...node,
      style: {
        ...node.style,
        textAlign: align,
      },
    }));
  };
  const handleSetTextColor = (color: string) => {
    updateNode(id, (node) => ({
      ...node,
      style: {
        ...node.style,
        color: color,
      },
    }));
  };
  const handleMeasuredChange = (measured: { w: number; h: number }) => {
    updateNode(id, (node) => ({
      ...node,
      measured: {
        width: measured.w ?? node.measured?.width,
        height: measured.h ?? node.measured?.height,
      },
    }));
  };
  const handleAddFile = async (resource: ResourceResult) => {
    try {
      console.log(resource);
      if (resource.file && roadmapId) {
        const response = await RoadmapService.uploadResource(
          roadmapId,
          resource.file
        );
        const newResource = {
          title: resource.title,
          url: response.result?.url,
        } as Resource;
        updateNode(id, (node) => ({
          ...node,
          data: {
            ...node.data,
            resources: [...(data.resources || []), newResource],
          },
        }));
      }
    } catch (err) {
      console.log(err);
    }
  };

  function removeResource(id: string, index: number) {
    updateNode(id, (node) => {
      const resources = ((node.data.resources || []) as Resource[]).filter(
        (_, i) => i !== index
      );
      return {
        ...node,
        data: {
          ...node.data,
          resources,
        },
      };
    });
  }
  useEffect(() => {}, [updateNode]);

  const safeTextAlign = ((): "left" | "center" | "right" | "justify" => {
    const a = style?.textAlign as string | undefined;
    if (a === "left" || a === "center" || a === "right" || a === "justify") {
      return a;
    }
    return "center";
  })();

  return (
    <div className="flex flex-col gap-4">
      <div>
        <div>
          <div className="font-thin text-sm text-gray-600 text-[14px]">
            LABEL
          </div>
          <input
            value={tempLabel}
            onChange={(e) => {
              setTempLabel(e.target.value);
            }}
            onBlur={() => {
              const v = tempLabel.trim();
              if (!v) {
                setTempLabel(prevLabel);
                return;
              }
              updateNode(id, (node) => ({
                ...node,
                data: { ...node.data, label: v },
              }));
            }}
            onFocus={() => {
              setPreLabel(tempLabel);
            }}
            className="w-full p-2 border border-gray-300 rounded-md mt-1"
          />
        </div>
      </div>

      <Dimension
        measured={measured}
        position={position}
        onPositionChange={handlePositionChange}
        onMeasuredChange={handleMeasuredChange}
      />
      <div>
        <div className="font-thin text-sm text-gray-600 text-[14px]">
          RESOURCE
        </div>
        <div className="space-y-1">
          {data.resources?.map((r, i) => (
            <div key={i} className="flex items-center gap-2">
              <a
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                className="underline cursor-pointer text-blue-600 hover:text-blue-800"
                onClick={(e) => e.stopPropagation()}
              >
                {r.title}
              </a>

              <button
                onClick={(e) => {
                  e.stopPropagation();
                  removeResource(id, i);
                }}
                className="text-red-500 hover:text-red-700 font-bold"
                type="button"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
      <BackgroundNode
        color={style?.backgroundColor || "#fbbf24"}
        onChange={handleSetBgColor}
      />
      <BorderNode
        color={style?.borderColor || "#000000"}
        onChange={handleSetBorderColor}
      />
      <TextColor
        color={style?.color || "#000000"}
        onChange={handleSetTextColor}
      />
      <TextSize
        textSize={style?.fontSize || 14}
        onTextSizeChange={handleSetTextSize}
      />
      <TextAlign textAlign={safeTextAlign} onChange={handleSetTextAlign} />

      {/* Add resource */}
      <div>
        <button
          onClick={() => setOpenResource(true)}
          className="px-3 py-1 rounded bg-blue-600 text-white"
        >
          Add Resource
        </button>

        <AddResourceModal
          open={openResource}
          onClose={() => setOpenResource(false)}
          onSubmit={handleAddFile}
          accept="application/pdf"
          initialTitle=""
        />
      </div>
    </div>
  );
}

export default ResourceProperties;
