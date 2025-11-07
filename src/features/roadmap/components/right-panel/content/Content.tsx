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
import { useEffect, useState } from "react";
import { IoCloseSharp } from "react-icons/io5";
import { useUpdateNode } from "../../../hooks/useUpdateNode";
import { Video, type VideoAttrs } from "../../../utils/tiptap-extensions/Video";
import MenuBar from "../content/MenuBar";
import Image from "@tiptap/extension-image";
import {
  ResizableImage,
  type ImageAttrs,
} from "../../../utils/tiptap-extensions/ResizableImage";
import { RoadmapService } from "../../../services/roadmap.service";
import { useAppSelector } from "../../../../../store/hooks";
import StatusDropdown from "./StatusDropdown";
import type { NodeTracking } from "../../../../../types/dto/roadmap.dto";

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
  const updateNode = useUpdateNode();
  const [trackingStatus, setTrackingStatus] = useState<NodeTracking>();
  const roadmapId = useAppSelector((state) => state.roadmap.view.roadmapId);

  const editor = useEditor({
    extensions,
    content:
      content ||
      `
      <p>This is an example content. You can edit this content using the rich text editor.</p>
      <div data-image-wrap="true" class="w-full flex justify-center"><div class="image-item" style="width: 25.6744%;"><img src="https://api.memap.id.vn:8280/roadmap-service/road-map/api/file/media/download/4e0d771f-26c0-47c0-9c3b-3c729339152c.jpg" id="img-1762489608557-0.1307786288541869"><figcaption>860332838c3e37e20a2ce62218e99d04.jpg</figcaption></div></div>
      `,
    editable: type === "edit" ? true : false,
    onUpdate({ editor }) {
      const html = editor.getHTML();
      console.log(html);
      updateNode(id, (node) => ({
        ...node,
        data: {
          ...node.data,
          content: html,
        },
      }));
    },
  });
  const handleUpdateStatusNode = async (value: NodeTracking) => {
    try {
      if (roadmapId) {
        const data = {
          nodeId: id,
          status: value,
        };
        await RoadmapService.updateNodeTracking(roadmapId, data);
      }
    } catch (e) {
      console.log(e);
    }
  };
  // get status node
  const getStatusNode = async () => {
    try {
      if (roadmapId) {
        const response = await RoadmapService.getStatusOfANode(roadmapId, id);
        if (response.result?.trackingStatus) {
          setTrackingStatus(response.result.trackingStatus);
          console.log();
        }
      }
    } catch (e) {
      console.log(e);
    }
  };
  useEffect(() => {
    if (editor && content !== undefined) {
      editor.commands.setContent(content);
    }
    // get node status
    if (type === "view") getStatusNode();
  }, []);
  return (
    <div className="w-full h-full bg-white p-8 rounded-lg shadow-lg flex flex-col gap-2">
      <div className="flex flex-row justify-between items-start">
        <div className="w-full">
          {type == "view" && (
            <StatusDropdown
              initial={trackingStatus}
              onChange={handleUpdateStatusNode}
            />
          )}
          {type == "edit" && (
            <div>
              <div className="text-2xl font-medium">Content</div>
              <p className="text-[#979797] text-sm">
                Modify the content of this node just like editing text in a
                document.
              </p>
            </div>
          )}
        </div>

        <IoCloseSharp
          className="p-2 w-[40px] h-[40px] rounded-lg cursor:pointer hover:bg-gray-200"
          onClick={() => setOpenContent(false)}
        />
      </div>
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
