import type { Editor } from "@tiptap/core";
import { useRef } from "react";
import { RoadmapService } from "../../../services/roadmap.service";

function AddVideo({ editor }: { editor: Editor }) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  return (
    <div>
      <input
        ref={fileInputRef}
        type="file"
        accept="video/*"
        style={{ display: "none" }}
        onChange={(e) => {
          const file = e.target.files?.[0];
          if (!file) return;

          const reader = new FileReader();
          reader.onload = async () => {
            if (typeof reader.result === "string") {
              try {
                const response = await RoadmapService.uploadFile(file);
                if (response.result?.url)
                  editor.commands.setVideo({
                    src: response.result.url,
                    controls: true,
                    width: "33.33%",
                    align: "center",
                  });
              } catch (e) {
                console.log(e);
              }
            }
          };
          reader.readAsDataURL(file);
        }}
      />

      <button
        className="cursor-pointer"
        onClick={() => {
          fileInputRef.current?.click(); // Mở File Explorer
        }}
      >
        Add Video
      </button>
    </div>
  );
}

export default AddVideo;
