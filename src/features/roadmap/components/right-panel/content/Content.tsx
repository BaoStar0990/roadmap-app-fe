import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import Highlight from "@tiptap/extension-highlight";
import Link from "@tiptap/extension-link";
import {
  BulletList,
  ListItem,
  OrderedList,
  TaskItem,
  TaskList,
} from "@tiptap/extension-list";
import Subscript from "@tiptap/extension-subscript";
import Superscript from "@tiptap/extension-superscript";
import TextAlign from "@tiptap/extension-text-align";
import { TextStyleKit } from "@tiptap/extension-text-style";
import Underline from "@tiptap/extension-underline";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { all, createLowlight } from "lowlight";
import { useEffect } from "react";
import { IoCloseSharp } from "react-icons/io5";
import { useUpdateNode } from "../../../hooks/useUpdateNode";
import { Video, type VideoAttrs } from "../../../utils/tiptap-extensions/Video";
import MenuBar from "../content/MenuBar";
import Image from "@tiptap/extension-image";
import {
  ResizableImage,
  type ImageAttrs,
} from "../../../utils/tiptap-extensions/ResizableImage";

const lowlight = createLowlight(all);

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    videoExtension: {
      setVideo: (attrs: VideoAttrs) => ReturnType;
    };
    imageExtension: {
      setResizableImage: (attrs: ImageAttrs) => ReturnType;
    };
  }
}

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
  Image.configure({}),
  ResizableImage,
  Video,
];

function Content({
  id,
  content,
  setOpenContent,
  type,
}: {
  id: string;
  content: string | undefined;
  setOpenContent: (openContent: boolean) => void;
  type: "edit" | "view";
}) {
  const editor = useEditor({
    extensions,
    content:
      content ||
      `
      <p>This is an example content. You can edit this content using the rich text editor.</p>
      <img src="https://res.cloudinary.com/duknvzvix/image/upload/v1761929049/uxm7qesbyovsnwkrmjqn.jpg" style="width:50%;height:auto;" />`,
    editable: type === "edit" ? true : false,
  });

  const updateNode = useUpdateNode();

  const handleSave = () => {
    if (!editor) return;
    const html = editor.getHTML();
    console.log("HTML content:", html);
    updateNode(id, (node) => ({
      ...node,
      data: {
        ...node.data,
        content: html,
      },
    }));
  };
  useEffect(() => {
    if (editor && content !== undefined) {
      editor.commands.setContent(content);
    }
  }, [content, editor]);
  return (
    <div className="w-full h-full bg-white p-8 rounded-lg shadow-lg flex flex-col gap-2">
      <div className="flex flex-row justify-between items-start">
        <div>
          <div className="text-2xl font-medium">Content</div>
          <p className="text-[#979797] text-sm">
            Modify the content of this node just like editing text in a
            document.
          </p>
        </div>

        <IoCloseSharp
          className="p-2 w-[40px] h-[40px] rounded-lg cursor:pointer hover:bg-gray-200"
          onClick={() => setOpenContent(false)}
        />
      </div>
      <button onClick={handleSave} className="px-2 py-1 bg-green-700 rounded">
        💾 Save
      </button>
      {type === "edit" && <MenuBar editor={editor} />}
      <div
        className="h-full max-h-[540px] overflow-y-auto mt-2 mb-2 border-2
       border-gray-300 rounded-sm p-2"
      >
        <EditorContent editor={editor} className="tiptap-content p-3" />
      </div>
    </div>
  );
}

export default Content;
