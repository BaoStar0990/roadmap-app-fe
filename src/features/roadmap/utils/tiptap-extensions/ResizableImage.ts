/* eslint-disable @typescript-eslint/no-explicit-any */
import { Node, mergeAttributes } from "@tiptap/core";
import { ReactNodeViewRenderer } from "@tiptap/react";
import ResizableImageView from "./ResizableImageView";

export type ImageAttrs = {
  src: string | null;
  alt?: string | null;
  title?: string | null;
  width?: string; // '100%', '50%', '33%'
  height?: string | null; 
  align?: "left" | "center" | "right" | "float-left" | "float-right";
  caption?: string | null;
  id?: string | null;
};

export const ResizableImage = Node.create({
  name: "imageNode",
  group: "block",
  atom: true,
  draggable: true,

  addAttributes() {
    return {
      src: { default: null },
      alt: { default: null },
      title: { default: null },
      width: { default: "100%" },
      height: { default: null },
      align: { default: "center" },
      caption: { default: null },
      id: { default: null },
    };
  },

  parseHTML() {
    return [
      { tag: "div[data-image-wrap]" },
      { tag: "img[src]" },
      { tag: "figure" },
    ];
  },

  renderHTML({ HTMLAttributes }) {
    const attrs = { ...HTMLAttributes } as Record<string, any>;
    Object.keys(attrs).forEach((k) => {
      if (attrs[k] === null || attrs[k] === undefined) delete attrs[k];
    });

    const align = attrs.align || "center";
    const width = attrs.width || "100%";
    const caption = attrs.caption ?? null;

    // Xóa các thuộc tính của wrapper
    delete attrs.align;
    delete attrs.width;
    delete attrs.caption;

    const content = ["img", mergeAttributes(attrs)];

    // logic xử lý float
    if (align === "float-left" || align === "float-right") {
      const wrapperAttrs = {
        "data-image-wrap": "true",
        class: `image-item ${
          align === "float-left"
            ? "float-left mr-4 mb-2"
            : "float-right ml-4 mb-2"
        }`, // Tailwind classes
        style: `width: ${width};`, // Wrapper chính sẽ có width
      };

      // Dùng <figure> nếu có caption
      const tag = caption ? "figure" : "div";

      if (caption) {
        return [tag, wrapperAttrs, content, ["figcaption", {}, caption]];
      }
      return [tag, wrapperAttrs, content];
    }

    // full-width, dùng flex để căn chỉnh
    const wrapperAttrs = {
      "data-image-wrap": "true",
      class: `w-full flex justify-${
        align === "left" ? "start" : align === "right" ? "end" : "center"
      }`,
    };

    const containerAttrs = {
      class: "image-item",
      style: `width: ${width};`,
    };

    // Thêm logic figcaption
    if (caption) {
      return [
        "div",
        wrapperAttrs,
        ["div", containerAttrs, content, ["figcaption", {}, caption]],
      ];
    }

    // Không có caption
    return ["div", wrapperAttrs, ["div", containerAttrs, content]];
  },

  addCommands() {
    return {
      setResizableImage:
        (attrs: ImageAttrs) =>
        ({ commands }: any) => {
          if (!attrs?.src) return false;
          return commands.insertContent({
            type: this.name,
            attrs,
          });
        },

      updateImageAttrs:
        (attrs: Partial<ImageAttrs>) =>
        ({ commands }: any) => {
          return commands.updateAttributes(this.name, attrs);
        },
    } as any;
  },

  addNodeView() {
    return ReactNodeViewRenderer(ResizableImageView);
  },
});
