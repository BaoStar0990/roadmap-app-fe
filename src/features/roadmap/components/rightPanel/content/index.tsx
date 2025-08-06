import MenuBar from "./MenuBar";
import StarterKit from "@tiptap/starter-kit";
import { TextStyleKit } from "@tiptap/extension-text-style";
import { EditorContent, useEditor } from "@tiptap/react";
import Highlight from "@tiptap/extension-highlight";
import Underline from "@tiptap/extension-underline";
import Link from "@tiptap/extension-link";
import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import { all, createLowlight } from "lowlight";
import Superscript from "@tiptap/extension-superscript";
import Subscript from "@tiptap/extension-subscript";
import TextAlign from "@tiptap/extension-text-align";
import Image from "@tiptap/extension-image";
import {
  BulletList,
  ListItem,
  OrderedList,
  TaskItem,
  TaskList,
} from "@tiptap/extension-list";
import { useUpdateNode } from "../../../hooks/useUpdateNode";
import { Video } from "../../../utils/tiptapExtension/Video";

const lowlight = createLowlight(all);

const extensions = [
  TextStyleKit,
  StarterKit.configure({
    codeBlock: false,
  }),
  Highlight.configure({ multicolor: true }),
  Underline,
  Link.configure({
    openOnClick: true,
    autolink: true,
    enableClickSelection: true,
    defaultProtocol: "https",
    protocols: ["http", "https"],
  }),
  CodeBlockLowlight.configure({
    lowlight,
  }),
  Superscript,
  Subscript,
  TextAlign.configure({
    types: ["heading", "paragraph"],
  }),
  TaskList,
  TaskItem.configure({
    nested: true,
  }),
  BulletList,
  ListItem,
  OrderedList,
  Image.configure({
    allowBase64: true,
  }),
  Video,
];

function Content({ id, content }: { id: string; content: string | undefined }) {
  const editor = useEditor({
    extensions,
    content: `
     <p>This is an video:</p>
    <video
  controls
  width="640"
  height="360"
  src="https://res.cloudinary.com/duknvzvix/video/upload/v1754321161/bandicam_2025-08-04_13-43-59-252_tunit0.mp4">
</video>`,
  });

  const updateNode = useUpdateNode();

  const handleSave = () => {
    if (!editor) return;
    const html = editor.getHTML();
    updateNode(id, (node) => ({
      ...node,
      data: {
        ...node.data,
        content: html,
      },
    }));
  };

  return (
    <div className="w-full h-screen">
      <button onClick={handleSave} className="px-2 py-1 bg-green-700 rounded">
        💾 Save
      </button>
      <MenuBar editor={editor} />
      <div
        className="h-full max-h-[540px] overflow-y-auto mt-2 mb-2 border-2
       border-gray-300 rounded-sm p-2"
      >
        <EditorContent editor={editor} className="tiptap-content" />
      </div>
    </div>
  );
}

export default Content;
