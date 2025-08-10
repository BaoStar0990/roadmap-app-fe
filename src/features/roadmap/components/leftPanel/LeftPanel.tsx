import { useStore } from "@xyflow/react";
import { useState, type JSX } from "react";
import { Icons } from "../../../../assets/icons";
import { RoadmapService } from "../../services/roadmap.service";
import {
  convertToEdgeRequest,
  convertToEdges,
  convertToNodeRequest,
  convertToTopics,
} from "../../utils/convert-data";

interface LeftPanelProps {
  selectedEdgeType: string;
  setSelectedEdgeType: (type: string) => void;
}
interface ItemGroup {
  name: string;
  items: {
    type: string;
    label: string;
    img: JSX.Element | string | null;
  }[];
}
const itemGroups: ItemGroup[] = [
  {
    name: "Chung",
    items: [
      {
        type: "rounded-rectangle",
        label: "Rounded Rectangle",
        img: Icons.Shapes.RoundedRectangle,
      },
    ],
  },
  {
    name: "Topic",
    items: [
      {
        type: "rounded-rectangle",
        label: "Rounded Rectangle",
        img: Icons.Shapes.RoundedRectangle,
      },
    ],
  },
];

function LeftPanel({ selectedEdgeType, setSelectedEdgeType }: LeftPanelProps) {
  const [openGroup, setOpenGroup] = useState<string[] | null>(["Chung"]);
  const nodes = useStore((state) => state.nodes);
  const edges = useStore((state) => state.edges);
  const setNodes = useStore((state) => state.setNodes);
  const setEdges = useStore((state) => state.setEdges);

  const onDragStart = (event: React.DragEvent, nodeType: string) => {
    // Gán dữ liệu vào đối tượng drag
    event.dataTransfer.setData("application/reactflow", nodeType);
    event.dataTransfer.effectAllowed = "move";
  };

  const updateRoadmap = async () => {
    const nodeReqs = nodes.map((n) => convertToNodeRequest(n));
    const edgeRess = edges.map((e) => convertToEdgeRequest(e));
    RoadmapService.updateRoadmap("roadmap-01", {
      id: "roadmap-01",
      nodes: nodeReqs,
      edges: edgeRess,
    })
      .then((res) => {
        console.log(res);
        setNodes(convertToTopics(res.metadata.nodes));
        setEdges(convertToEdges(res.metadata.edges));
      })
      .catch((err) => {
        console.log(err);
      });
  };

  return (
    <div className="h-full w-full p-4">
      <div className="font-thin text-gray-600 text-[13px]">
        COMPONENTS (DRAG & DROP)
      </div>
      {itemGroups.map((group) => (
        <div key={group.name} className="mt-4">
          <button
            onClick={() =>
              openGroup?.includes(group.name)
                ? setOpenGroup(openGroup.filter((g) => g !== group.name))
                : setOpenGroup([...(openGroup ?? []), group.name])
            }
            className="cursor-pointer text-gray-600 text-[14px]"
          >
            <span className="text-[12px]">
              {openGroup?.includes(group.name) ? "▲" : "▼"}{" "}
            </span>
            {group.name}
          </button>
          {openGroup?.includes(group.name) && (
            <div className="mt-2 flex flex-row flex-wrap content-between gap-4">
              {group.items.map((item) => (
                <div
                  key={item.type}
                  onDragStart={(e) => onDragStart(e, item.type)}
                  draggable
                  className="p-1 text-center hover:bg-gray-200 cursor-pointer rounded-sm"
                >
                  {item.img}
                </div>
              ))}
            </div>
          )}
        </div>
      ))}

      <br></br>
      <select
        value={selectedEdgeType}
        onChange={(e) => setSelectedEdgeType(e.target.value)}
      >
        <option value="bezier-edge">Bezier Edge</option>
        <option value="straingt-edge">Straight Edge</option>
      </select>
      <button onClick={updateRoadmap}>Update Roadmap</button>
    </div>
  );
}

export default LeftPanel;
