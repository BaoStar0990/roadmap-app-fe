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
  Image,
];

function Content({ id, content }: { id: string; content: string | undefined }) {
  const editor = useEditor({
    extensions,
    content: JSON.parse(content || "{}"),
  });

  const updateNode = useUpdateNode();

  const handleSave = () => {
    if (!editor) return;

    // Lấy JSON từ editor
    const json = editor.getJSON();
    updateNode(id, (node) => ({
      ...node,
      data: {
        ...node.data,
        content: JSON.stringify(json),
      },
    }));
  };

  return (
    <div className="w-full h-screen">
      <button onClick={handleSave} className="px-2 py-1 bg-green-700 rounded">
        💾 Save
      </button>
      <MenuBar editor={editor} />
      <div className="h-full max-h-[540px] overflow-y-auto mt-2">
        <EditorContent editor={editor} className="tiptap-content" />
      </div>
    </div>
  );
}

export default Content;
