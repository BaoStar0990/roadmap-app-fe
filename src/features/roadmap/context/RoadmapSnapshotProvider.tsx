import { toPng } from "html-to-image";
import { useRef } from "react";
import { dataURLtoFile } from "../utils/convert-data";
import { RoadmapService } from "../services/roadmap.service";
import { RoadmapSnapshotContext } from "./RoadmapSnapshotContext";
import { useAppSelector } from "../../../store/hooks";

export function RoadmapSnapshotProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const viewportRef = useRef<HTMLElement | null>(null);
  const roadmapId = useAppSelector((state) => state.roadmap.editor.roadmapId);

  const registerViewport = (el: HTMLElement | null) => {
    viewportRef.current = el;
  };

  const capture = async () => {
    const viewportElement = viewportRef.current;
    if (!viewportElement) return;

    const dataUrl = await toPng(viewportElement, {
      backgroundColor: "#ffffff",
      pixelRatio: 2,
    });

    const file = dataURLtoFile(dataUrl, "roadmap.png");
    if (roadmapId) {
      console.log("call api capture");
      await RoadmapService.updateImageOfRoadmap(roadmapId, file);
    }
    console.log("asss");
  };

  return (
    <RoadmapSnapshotContext.Provider value={{ registerViewport, capture }}>
      {children}
    </RoadmapSnapshotContext.Provider>
  );
}
