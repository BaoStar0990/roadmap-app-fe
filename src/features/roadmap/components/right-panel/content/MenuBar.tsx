import { Editor, useEditorState } from "@tiptap/react";
import { useCallback, useState } from "react";
import { Icons } from "../../../../../assets/icons";
import AddImage from "../content/AddImage";
import AddVideo from "./AddVideo";
import AddYoutube from "./AddYoutube";
import { PiYoutubeLogo } from "react-icons/pi";

const highlightColors = [
  {
    color: "rgba(234, 179, 8, 0.4)",
    border: "rgba(234, 178, 8, 1)",
    label: "Yellow",
  },
  {
    color: "rgba(34, 197, 94, 0.4)",
    border: "rgba(34, 197, 94, 1)",
    label: "Green",
  },
  {
    color: "rgba(59, 130, 246, 0.4)",
    border: "rgba(59, 131, 246, 1)",
    label: "Blue",
  },
  {
    color: "rgba(239, 68, 68, 0.4)",
    border: "rgba(239, 68, 68, 1)",
    label: "Red",
  },
  {
    color: "rgba(168, 85, 247, 0.4)",
    border: "rgba(169, 85, 247, 1)",
    label: "Purple",
  },
];

function Menubar({ editor }: { editor: Editor }) {
  const editorState = useEditorState({
    editor,
    selector: (ctx) => {
      return {
        isBold: ctx.editor.isActive("bold") ?? false,
        isItalic: ctx.editor.isActive("italic") ?? false,
        isStrike: ctx.editor.isActive("strike") ?? false,
        isCode: ctx.editor.isActive("code") ?? false,
        isUnderline: ctx.editor.isActive("underline") ?? false,
        isHighlight: ctx.editor.isActive("highlight") ?? false,
        isLink: ctx.editor.isActive("link") ?? false,
        isSuperscript: ctx.editor.isActive("superscript") ?? false,
        isSubscript: ctx.editor.isActive("subscript") ?? false,
        isAlignLeft: ctx.editor.isActive({ textAlign: "left" }) ?? false,
        isAlignCenter: ctx.editor.isActive({ textAlign: "center" }) ?? false,
        isAlignRight: ctx.editor.isActive({ textAlign: "right" }) ?? false,
        isAlignJustify: ctx.editor.isActive({ textAlign: "justify" }) ?? false,
        isParagraph: ctx.editor.isActive("paragraph") ?? false,
        isHeading1: ctx.editor.isActive("heading", { level: 1 }) ?? false,
        isHeading2: ctx.editor.isActive("heading", { level: 2 }) ?? false,
        isHeading3: ctx.editor.isActive("heading", { level: 3 }) ?? false,
        isHeading4: ctx.editor.isActive("heading", { level: 4 }) ?? false,
        isHeading5: ctx.editor.isActive("heading", { level: 5 }) ?? false,
        isHeading6: ctx.editor.isActive("heading", { level: 6 }) ?? false,
        isBulletList: ctx.editor.isActive("bulletList") ?? false,
        isOrderedList: ctx.editor.isActive("orderedList") ?? false,
        isTaskList: ctx.editor.isActive("taskList") ?? false,
        isCodeBlock: ctx.editor.isActive("codeBlock") ?? false,
        isBlockquote: ctx.editor.isActive("blockquote") ?? false,
        canUndo: ctx.editor.can().chain().undo().run() ?? false,
        canRedo: ctx.editor.can().chain().redo().run() ?? false,
      };
    },
  });

  const setLink = useCallback(() => {
    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("URL", previousUrl);

    // cancelled
    if (url === null) {
      return;
    }

    // empty
    if (url === "") {
      editor.chain().focus().extendMarkRange("link").unsetLink().run();

      return;
    }

    // update link
    try {
      editor
        .chain()
        .focus()
        .extendMarkRange("link")
        .setLink({ href: url })
        .run();
    } catch (e: unknown) {
      if (e instanceof Error) {
        alert(e.message);
      }
    }
  }, [editor]);

  const [openHighlight, setOpenHighlight] = useState(false);
  const [openHeading, setOpenHeading] = useState(false);
  const [openList, setOpenList] = useState(false);
  const [addImage, setAddImage] = useState(false);
  const [addYoutube, setAddYoutube] = useState(false);

  let headingIcon = Icons.Editor.Heading;
  if (editorState.isHeading1) headingIcon = Icons.Editor.Heading1;
  else if (editorState.isHeading2) headingIcon = Icons.Editor.Heading2;
  else if (editorState.isHeading3) headingIcon = Icons.Editor.Heading3;
  else if (editorState.isHeading4) headingIcon = Icons.Editor.Heading4;
  else if (editorState.isHeading5) headingIcon = Icons.Editor.Heading5;
  else if (editorState.isHeading6) headingIcon = Icons.Editor.Heading6;

  let listIcon = Icons.Editor.List;
  if (editorState.isBulletList) listIcon = Icons.Editor.BulletList;
  else if (editorState.isOrderedList) listIcon = Icons.Editor.OrderedList;
  else if (editorState.isTaskList) listIcon = Icons.Editor.TaskList;

  return (
    <div className="flex flex-wrap gap-1 items-center bg-gray-50 p-2 rounded-xl border border-gray-200">
      {/* Undo/Redo Group */}
      <div className="flex items-center gap-0.5 bg-white rounded-lg p-1 shadow-sm">
        <button
          className="tiptap-button"
          onClick={() => editor.chain().focus().undo().run()}
          disabled={!editorState.canUndo}
          title="Undo"
        >
          {Icons.Editor.Undo}
        </button>
        <button
          className="tiptap-button"
          onClick={() => editor.chain().focus().redo().run()}
          disabled={!editorState.canRedo}
          title="Redo"
        >
          {Icons.Editor.Redo}
        </button>
      </div>
      
      <div className="tiptap-separator"></div>
      
      {/* Heading Dropdown */}
      <div className="relative inline-block">
        <div
          className="tiptap-button flex flex-row items-center justify-center gap-1 bg-white rounded-lg shadow-sm px-3"
          onClick={() => setOpenHeading(!openHeading)}
          title="Headings"
        >
          <div>{headingIcon}</div>
          <div className="w-3">{Icons.Editor.Dropdown}</div>
        </div>
        {openHeading && (
          <div
            className="absolute z-50 shadow-xl bg-white flex flex-col gap-1 p-2 border border-gray-200 rounded-xl mt-1 min-w-[140px]"
          >
            {/* heading1 */}
            <div
              className={`rounded-lg cursor-pointer hover:bg-blue-50 hover:text-blue-600
             text-sm flex items-center p-2.5 gap-2 transition-colors ${
               editorState.isHeading1 ? "bg-blue-100 text-blue-600" : "text-gray-700"
             }`}
              onClick={() =>
                editor.chain().focus().toggleHeading({ level: 1 }).run()
              }
            >
              {Icons.Editor.Heading1}
              <span>Heading 1</span>
            </div>

            {/* Heading 2 */}
            <div
              className={`rounded-lg cursor-pointer hover:bg-blue-50 hover:text-blue-600
             text-sm flex items-center p-2.5 gap-2 transition-colors ${
               editorState.isHeading2 ? "bg-blue-100 text-blue-600" : "text-gray-700"
             }`}
              onClick={() =>
                editor.chain().focus().toggleHeading({ level: 2 }).run()
              }
            >
              {Icons.Editor.Heading2}
              <span>Heading 2</span>
            </div>

            <div
              className={`rounded-lg cursor-pointer hover:bg-blue-50 hover:text-blue-600
             text-sm flex items-center p-2.5 gap-2 transition-colors ${
               editorState.isHeading3 ? "bg-blue-100 text-blue-600" : "text-gray-700"
             }`}
              onClick={() =>
                editor.chain().focus().toggleHeading({ level: 3 }).run()
              }
            >
              {Icons.Editor.Heading3}
              <span>Heading 3</span>
            </div>

            <div
              className={`rounded-lg cursor-pointer hover:bg-blue-50 hover:text-blue-600
             text-sm flex items-center p-2.5 gap-2 transition-colors ${
               editorState.isHeading4 ? "bg-blue-100 text-blue-600" : "text-gray-700"
             }`}
              onClick={() =>
                editor.chain().focus().toggleHeading({ level: 4 }).run()
              }
            >
              {Icons.Editor.Heading4}
              <span>Heading 4</span>
            </div>
            <div
              className={`rounded-lg cursor-pointer hover:bg-blue-50 hover:text-blue-600
             text-sm flex items-center p-2.5 gap-2 transition-colors ${
               editorState.isHeading5 ? "bg-blue-100 text-blue-600" : "text-gray-700"
             }`}
              onClick={() =>
                editor.chain().focus().toggleHeading({ level: 5 }).run()
              }
            >
              {Icons.Editor.Heading5}
              <span>Heading 5</span>
            </div>
            <div
              className={`rounded-lg cursor-pointer hover:bg-blue-50 hover:text-blue-600
             text-sm flex items-center p-2.5 gap-2 transition-colors ${
               editorState.isHeading6 ? "bg-blue-100 text-blue-600" : "text-gray-700"
             }`}
              onClick={() =>
                editor.chain().focus().toggleHeading({ level: 6 }).run()
              }
            >
              {Icons.Editor.Heading6}
              <span>Heading 6</span>
            </div>
          </div>
        )}
        {openHeading && (
          <div
            className="fixed top-0 w-screen h-screen z-49 left-0"
            onClick={() => {
              setOpenHeading(false);
            }}
          ></div>
        )}
      </div>

      {/* list */}
      <div className="relative inline-block">
        <div
          className="tiptap-button flex flex-row items-center justify-center gap-1 bg-white rounded-lg shadow-sm px-3"
          onClick={() => setOpenList(!openList)}
          title="Lists"
        >
          <div>{listIcon}</div>
          <div className="w-3">{Icons.Editor.Dropdown}</div>
        </div>
        {openList && (
          <div
            className="absolute z-50 shadow-xl bg-white flex flex-col gap-1 p-2 border border-gray-200 rounded-xl mt-1 min-w-[140px]"
          >
            <div
              className={`rounded-lg cursor-pointer hover:bg-blue-50 hover:text-blue-600
             text-sm flex items-center p-2.5 gap-2 transition-colors ${
               editorState.isBulletList ? "bg-blue-100 text-blue-600" : "text-gray-700"
             }`}
              onClick={() => editor.chain().focus().toggleBulletList().run()}
            >
              {Icons.Editor.BulletList}
              <span>Bullet List</span>
            </div>
            <div
              className={`rounded-lg cursor-pointer hover:bg-blue-50 hover:text-blue-600
             text-sm flex items-center p-2.5 gap-2 transition-colors ${
               editorState.isOrderedList ? "bg-blue-100 text-blue-600" : "text-gray-700"
             }`}
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
            >
              {Icons.Editor.OrderedList}
              <span>Ordered List</span>
            </div>
            <div
              className={`rounded-lg cursor-pointer hover:bg-blue-50 hover:text-blue-600
             text-sm flex items-center p-2.5 gap-2 transition-colors ${
               editorState.isTaskList ? "bg-blue-100 text-blue-600" : "text-gray-700"
             }`}
              onClick={() => editor.chain().focus().toggleTaskList().run()}
            >
              {Icons.Editor.TaskList}
              <span>Task List</span>
            </div>
          </div>
        )}
        {openList && (
          <div
            className="fixed top-0 w-screen h-screen z-49 left-0"
            onClick={() => {
              setOpenList(false);
            }}
          ></div>
        )}
      </div>

      <div className="tiptap-separator"></div>

      {/* Text Format Group */}
      <div className="flex items-center gap-0.5 bg-white rounded-lg p-1 shadow-sm">
        <button
          className={`tiptap-button ${
            editorState.isBold ? "tiptap-is-active" : ""
          }`}
          onClick={() => editor.chain().focus().toggleBold().run()}
          title="Bold"
        >
          {Icons.Editor.Bold}
        </button>
        <button
          className={`tiptap-button ${
          editorState.isItalic ? "tiptap-is-active" : ""
        }`}
        onClick={() => editor.chain().focus().toggleItalic().run()}
        title="Italic"
      >
        {Icons.Editor.Italic}
      </button>
      <button
        className={`tiptap-button ${
          editorState.isStrike ? "tiptap-is-active" : ""
        }`}
        onClick={() => editor.chain().focus().toggleStrike().run()}
        title="Strikethrough"
      >
        {Icons.Editor.Strike}
      </button>
      <button
        className={`tiptap-button ${
          editorState.isUnderline ? "tiptap-is-active" : ""
        }`}
        onClick={() => editor.chain().focus().toggleUnderline().run()}
        title="Underline"
      >
        {Icons.Editor.Underline}
      </button>
      </div>

      {/* Highlight */}
      <div className="relative inline-block">
        <button
          className={`tiptap-button bg-white rounded-lg shadow-sm ${
            editorState.isHighlight ? "tiptap-is-active" : ""
          }`}
          onClick={() => {
            setOpenHighlight(!openHighlight);
          }}
          title="Highlight"
        >
          {Icons.Editor.Highlight}
        </button>
        {openHighlight && (
          <div
            className="absolute flex items-center left-0 z-50 border border-gray-200 
          gap-1 bg-white p-2 rounded-xl shadow-xl mt-1"
          >
            {highlightColors.map((c) => (
              <div key={c.color} className="p-1 hover:bg-gray-100 rounded-full flex items-center justify-center transition-colors">
                <button
                  className="w-7 h-7 rounded-full cursor-pointer border-2 hover:scale-110 transition-transform"
                  style={{ backgroundColor: c.color, borderColor: c.border }}
                  onClick={() => {
                    editor
                      .chain()
                      .focus()
                      .toggleHighlight({ color: c.color })
                      .run();
                    setOpenHighlight(false);
                  }}
                  title={c.label}
                />
              </div>
            ))}
            <div className="tiptap-separator"></div>
            <div className="p-1 hover:bg-gray-100 rounded-full flex items-center justify-center transition-colors">
              <button
                className="w-7 h-7 rounded-full bg-gray-100 hover:bg-gray-200 cursor-pointer flex items-center justify-center hover:scale-110 transition-transform"
                onClick={() => {
                  editor.chain().focus().unsetHighlight().run();
                  setOpenHighlight(false);
                }}
                title="Remove highlight"
              >
                {Icons.Editor.Remove}
              </button>
            </div>
          </div>
        )}
        {openHighlight && (
          <div
            className="fixed top-0 left-0 w-screen h-screen z-49"
            onClick={() => setOpenHighlight(false)}
          ></div>
        )}
      </div>

      <button
        className={`tiptap-button bg-white rounded-lg shadow-sm ${
          editorState.isLink ? "tiptap-is-active" : ""
        }`}
        onClick={setLink}
        title="Add Link"
      >
        {Icons.Editor.Link}
      </button>
      
      <div className="tiptap-separator"></div>
      
      {/* Script & Align Group */}
      <div className="flex items-center gap-0.5 bg-white rounded-lg p-1 shadow-sm">
        <button
          className={`tiptap-button ${
            editorState.isSuperscript ? "tiptap-is-active" : ""
          }`}
          onClick={() => editor.chain().focus().toggleSuperscript().run()}
          title="Superscript"
        >
          {Icons.Editor.Superscript}
        </button>
        <button
          className={`tiptap-button ${
            editorState.isSubscript ? "tiptap-is-active" : ""
          }`}
          onClick={() => editor.chain().focus().toggleSubscript().run()}
          title="Subscript"
        >
          {Icons.Editor.Subscript}
        </button>
      </div>
      
      <div className="tiptap-separator"></div>
      
      {/* Alignment Group */}
      <div className="flex items-center gap-0.5 bg-white rounded-lg p-1 shadow-sm">
        <button
          className={`tiptap-button ${
            editorState.isAlignLeft ? "tiptap-is-active" : ""
          }`}
          onClick={() => editor.chain().focus().setTextAlign("left").run()}
          title="Align Left"
        >
          {Icons.Editor.AlignLeft}
        </button>
        <button
          className={`tiptap-button ${
            editorState.isAlignCenter ? "tiptap-is-active" : ""
          }`}
          onClick={() => editor.chain().focus().setTextAlign("center").run()}
          title="Align Center"
        >
          {Icons.Editor.AlignCenter}
        </button>
        <button
          className={`tiptap-button ${
            editorState.isAlignRight ? "tiptap-is-active" : ""
          }`}
          onClick={() => editor.chain().focus().setTextAlign("right").run()}
          title="Align Right"
        >
          {Icons.Editor.AlignRight}
        </button>
        <button
          className={`tiptap-button ${
            editorState.isAlignJustify ? "tiptap-is-active" : ""
          }`}
          onClick={() => editor.chain().focus().setTextAlign("justify").run()}
          title="Justify"
        >
          {Icons.Editor.AlignJustify}
        </button>
      </div>
      
      <div className="tiptap-separator"></div>

      {/* Block Elements Group */}
      <div className="flex items-center gap-0.5 bg-white rounded-lg p-1 shadow-sm">
        <button
          className={`tiptap-button ${
            editorState.isBlockquote ? "tiptap-is-active" : ""
          }`}
          onClick={() => editor.chain().focus().toggleBlockquote().run()}
          title="Blockquote"
        >
          {Icons.Editor.Blockquote}
        </button>
        <button
          className={`tiptap-button ${
            editorState.isCodeBlock ? "tiptap-is-active" : ""
          }`}
          onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          title="Code Block"
        >
          {Icons.Editor.CodeBlock}
        </button>
        <button
          className={`tiptap-button ${
            editorState.isCode ? "tiptap-is-active" : ""
          }`}
          onClick={() => editor.chain().focus().toggleCode().run()}
          title="Inline Code"
        >
          {Icons.Editor.Code}
        </button>
      </div>
      
      <div className="tiptap-separator"></div>

      {/* Media Group */}
      <div className="flex items-center gap-0.5 bg-white rounded-lg p-1 shadow-sm">
        {/* Youtube */}
        <button
          className="tiptap-button"
          onClick={() => setAddYoutube(true)}
          title="Add YouTube Video"
        >
          <PiYoutubeLogo className="w-5 h-5" />
        </button>

        {/* Add Image */}
        <button
          className="tiptap-button"
          onClick={() => setAddImage(!addImage)}
          title="Add Image"
        >
          {Icons.Editor.AddImage}
        </button>

        {/* Add Video */}
        <AddVideo editor={editor} />
      </div>
      
      {addImage && <AddImage editor={editor} onClose={setAddImage} />}
      {addYoutube && <AddYoutube editor={editor} onClose={() => setAddYoutube(false)} />}
    </div>
  );
}

export default Menubar;
