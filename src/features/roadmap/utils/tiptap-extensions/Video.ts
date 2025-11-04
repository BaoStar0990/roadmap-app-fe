import { Node, mergeAttributes } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";
import VideoNodeView from "./VideoNodeView";

export type VideoAttrs = {
  src: string | null;
  controls?: boolean;
  width?: string; // ví dụ '100%', '50%', '33%'
  height?: string | null; // optional (we'll keep auto)
  align?: "left" | "center" | "right";
  id?: string; // optional id nếu cần
};

export const Video = Node.create({
  name: "video",
  group: "block",
  atom: true,
  draggable: true,

  addAttributes() {
    return {
      src: { default: null },
      controls: { default: true },
      width: { default: "100%" },
      height: { default: null },
      align: { default: "center" },
      id: { default: null },
    };
  },

  parseHTML() {
    return [{ tag: "div[data-video-wrap]" }, { tag: "video" }];
  },

  renderHTML({ HTMLAttributes }) {
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const attrs = { ...HTMLAttributes } as Record<string, any>;
    // remove null/undef
    Object.keys(attrs).forEach((k) => {
      if (attrs[k] === null || attrs[k] === undefined) delete attrs[k];
    });

    if (attrs.controls) attrs.controls = "";
    else delete attrs.controls;

    const align = attrs.align || "center";
    // keep width as style on video container item
    const width = attrs.width || "100%";
    delete attrs.align;
    delete attrs.width;

    // wrapper is full width flex container, but child video container width controls how many per row.
    return [
      "div",
      {
        "data-video-wrap": "true",
        class: `w-full flex justify-${
          align === "left" ? "start" : align === "right" ? "end" : "center"
        }`,
      },
      [
        "div",
        { class: "video-item", style: `width: ${width};` },
        ["video", mergeAttributes(attrs)],
      ],
    ];
  },

  addCommands() {
    return {
      // insert video node (attrs must include src)
      setVideo:
        (attrs: VideoAttrs) =>
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ({ commands }: any) => {
          if (!attrs?.src) return false;
          return commands.insertContent({
            type: this.name,
            attrs,
          });
        },

      // helper to update attributes of current video node
      updateVideoAttrs:
        (attrs: Partial<VideoAttrs>) =>
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        ({ commands }: any) => {
          return commands.updateAttributes(this.name, attrs);
        },
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
    } as any;
  },

  // use React NodeView to get interactive UI (resize handles etc.)
  addNodeView() {
    return ReactNodeViewRenderer(VideoNodeView);
  },
});
