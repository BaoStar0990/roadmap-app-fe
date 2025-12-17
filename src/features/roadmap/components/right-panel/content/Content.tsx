import CodeBlockLowlight from "@tiptap/extension-code-block-lowlight";
import Highlight from "@tiptap/extension-highlight";
import Image from "@tiptap/extension-image";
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
import Youtube from "@tiptap/extension-youtube";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { all, createLowlight } from "lowlight";
import { useEffect, useState, useRef } from "react";
import { IoCloseSharp } from "react-icons/io5";
import { HiSparkles } from "react-icons/hi2";
import { useAppSelector } from "../../../../../store/hooks";
import type { NodeTracking } from "../../../../../types/dto/roadmap.dto";
import { useUpdateNode } from "../../../hooks/useUpdateNode";
import { RoadmapService } from "../../../services/roadmap.service";
import {
  ResizableImage,
  type ImageAttrs,
} from "../../../utils/tiptap-extensions/ResizableImage";
import { Video, type VideoAttrs } from "../../../utils/tiptap-extensions/Video";
import MenuBar from "../content/MenuBar";
import StatusDropdown from "./StatusDropdown";
import AIChatPanel from "./AIChatPanel";
import { docxToTiptapHtml } from "../../../utils/tiptap-extensions/ConvertDocs";

const lowlight = createLowlight(all);

declare module "@tiptap/core" {
  interface Commands<ReturnType> {
    videoExtension: {
      setVideo: (attrs: VideoAttrs) => ReturnType;
    };
    imageExtension: {
      setResizableImage: (attrs: ImageAttrs) => ReturnType;
    };
    setYoutubeVideo: {
      (options: {
        src: string;
        width?: number;
        height?: number;
        align?: "left" | "center" | "right";
      }): ReturnType;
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
  Youtube,
];

function Content({
  id,
  content,
  setOpenContent,
  type,
  onTrackingChange,
  nodeTitle,
}: {
  id: string;
  content: string | undefined;
  setOpenContent: (openContent: boolean) => void;
  type: "edit" | "view";
  onTrackingChange?: () => void;
  nodeTitle?: string;
}) {
  const updateNode = useUpdateNode();
  const [trackingStatus, setTrackingStatus] = useState<NodeTracking>();
  const roadmapId = useAppSelector((state) => state.roadmap.view.roadmapId);
  const [isLoading, setIsLoading] = useState(false);
  const [isAIChatOpen, setIsAIChatOpen] = useState(false);
  const [isGenerating, setIsGenerating] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const editor = useEditor({
    extensions,
    content:
      content ||
      `
      <p>This is an example content. You can edit this content using the rich text editor.</p>
      `,
    editable: type === "edit" ? true : false,
    onTransaction({ editor }) {
      const html = editor.getHTML();
      // console.log("Content updated:", html);
      console.log("Current content:", editor.getJSON());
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
        // Notify parent to refresh tracking data
        if (onTrackingChange) {
          onTrackingChange();
        }
      }
    } catch (e) {
      console.log(e);
    }
  };
  // get status node
  const getStatusNode = async () => {
    try {
      if (roadmapId) {
        setIsLoading(true);
        const response = await RoadmapService.getStatusOfANode(roadmapId, id);
        if (response.result?.trackingStatus) {
          setTrackingStatus(response.result.trackingStatus);
        }
      }
    } catch (e) {
      console.log(e);
    } finally {
      setIsLoading(false);
    }
  };
  useEffect(() => {
    if (editor && content !== undefined) {
      editor.commands.setContent(content);
    }
    // get node status
    if (type === "view") getStatusNode();
  }, []);

  const handleImportFileClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileSelected = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];
    if (!file) return;

    try {
      setIsGenerating(true);
      const tiptapHtml = await docxToTiptapHtml(file);
      editor?.commands.setContent(tiptapHtml);
      console.log("Imported content:", tiptapHtml);
      updateNode(id, (node) => ({
        ...node,
        data: {
          ...node.data,
          content: tiptapHtml,
        },
      }));
    } catch (error) {
      console.error("Error importing file:", error);
      alert("Failed to import file. Please try again.");
    } finally {
      setIsGenerating(false);
      // Reset input
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  };

  return (
    <div className="w-full h-full bg-white p-8 rounded-2xl shadow-lg flex flex-row gap-4 relative overflow-hidden">
      {/* Main Content Area */}
      <div
        className={`flex flex-col gap-2 transition-all duration-300 ${
          isAIChatOpen ? "w-1/2" : "w-full"
        }`}
      >
        <div className="flex flex-row justify-between items-start">
          <div className="w-full">
            {type == "view" &&
              (isLoading ? (
                <div className="flex justify-start items-center">
                  <div className="animate-spin rounded-full h-6 w-6 border-3 border-gray-300 border-t-[#157EFF]"></div>
                </div>
              ) : (
                <div className="flex flex-col gap-3">
                  {/* Node Title for View Mode */}
                  {nodeTitle && (
                    <div className="flex items-center gap-2">
                      <span className="px-4 py-1.5 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-lg font-semibold rounded-lg shadow-md">
                        {nodeTitle}
                      </span>
                    </div>
                  )}
                  <div className="flex items-center gap-3">
                    <StatusDropdown
                      initial={trackingStatus}
                      onChange={handleUpdateStatusNode}
                    />
                    <button
                      className="flex items-center gap-1.5 px-3 py-1.5 bg-gradient-to-r from-purple-500 to-blue-500 text-white text-sm font-medium rounded-lg hover:from-purple-600 hover:to-blue-600 transition-all duration-200 shadow-sm hover:shadow-md"
                      onClick={() => setIsAIChatOpen(!isAIChatOpen)}
                    >
                      <svg
                        xmlns="http://www.w3.org/2000/svg"
                        viewBox="0 0 24 24"
                        fill="currentColor"
                        className="w-4 h-4"
                      >
                        <path d="M9.813 15.904L9 18.75l-.813-2.846a4.5 4.5 0 00-3.09-3.09L2.25 12l2.846-.813a4.5 4.5 0 003.09-3.09L9 5.25l.813 2.846a4.5 4.5 0 003.09 3.09L15.75 12l-2.846.813a4.5 4.5 0 00-3.09 3.09zM18.259 8.715L18 9.75l-.259-1.035a3.375 3.375 0 00-2.455-2.456L14.25 6l1.036-.259a3.375 3.375 0 002.455-2.456L18 2.25l.259 1.035a3.375 3.375 0 002.456 2.456L21.75 6l-1.035.259a3.375 3.375 0 00-2.456 2.456zM16.894 20.567L16.5 21.75l-.394-1.183a2.25 2.25 0 00-1.423-1.423L13.5 18.75l1.183-.394a2.25 2.25 0 001.423-1.423l.394-1.183.394 1.183a2.25 2.25 0 001.423 1.423l1.183.394-1.183.394a2.25 2.25 0 00-1.423 1.423z" />
                      </svg>
                      Chat AI
                    </button>
                  </div>
                </div>
              ))}
            {type == "edit" && (
              <div className="flex items-start justify-between w-full">
                <div>
                  {nodeTitle && (
                    <div className="flex items-center gap-2 mb-2">
                      <span className="px-3 py-1 bg-gradient-to-r from-indigo-500 to-purple-500 text-white text-sm font-semibold rounded-lg">
                        {nodeTitle}
                      </span>
                    </div>
                  )}
                  <div className="text-2xl font-medium">Content</div>
                  <p className="text-[#979797] text-sm">
                    Modify the content of this node just like editing text in a
                    document.
                  </p>
                </div>
                <div className="flex gap-3 justify-center items-center">
                  <button
                    onClick={handleImportFileClick}
                    disabled={isGenerating}
                    className="px-4 py-2 bg-blue-500 text-white text-sm font-medium rounded-xl hover:bg-blue-600 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? "Importing..." : "Import file"}
                  </button>
                  <button
                    onClick={async () => {
                      if (!nodeTitle || isGenerating) return;
                      setIsGenerating(true);
                      try {
                        // TODO: Call AI API to generate content
                        await new Promise((resolve) =>
                          setTimeout(resolve, 2000)
                        );
                        const generatedContent = `
                        <h2>${nodeTitle}</h2>
                        <p>Đây là nội dung được tạo tự động bởi AI cho chủ đề <strong>${nodeTitle}</strong>.</p>
                        <h3>Giới thiệu</h3>
                        <p>Nội dung giới thiệu về ${nodeTitle}...</p>
                        <h3>Nội dung chính</h3>
                        <ul>
                          <li>Điểm quan trọng 1</li>
                          <li>Điểm quan trọng 2</li>
                          <li>Điểm quan trọng 3</li>
                        </ul>
                        <h3>Tổng kết</h3>
                        <p>Tóm tắt những điểm chính về ${nodeTitle}.</p>
                      `;
                        editor?.commands.setContent(generatedContent);
                      } catch (error) {
                        console.error("Error generating content:", error);
                      } finally {
                        setIsGenerating(false);
                      }
                    }}
                    disabled={isGenerating}
                    className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-500 to-pink-500 text-white text-sm font-medium rounded-xl hover:from-purple-600 hover:to-pink-600 transition-all duration-200 shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {isGenerating ? (
                      <>
                        <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
                        Đang tạo...
                      </>
                    ) : (
                      <>
                        <HiSparkles className="w-4 h-4" />
                        Auto Gen Content
                      </>
                    )}
                  </button>
                </div>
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
          className="h-full overflow-y-auto mt-2 border-2
         border-gray-300 rounded-sm"
        >
          <EditorContent editor={editor} className="tiptap-content p-3" />
        </div>
      </div>

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept=".docx,.doc,.txt"
        onChange={handleFileSelected}
        className="hidden"
      />

      {/* AI Chat Panel */}
      <AIChatPanel
        isOpen={isAIChatOpen}
        onClose={() => setIsAIChatOpen(false)}
        nodeId={id}
        nodeContent={content}
      />
    </div>
  );
}

export default Content;
