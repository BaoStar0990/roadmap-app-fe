import { Editor, useEditorState } from "@tiptap/react";
import { useCallback, useState } from "react";
import { Icons } from "../../../../../assets/icons";
import AddImage from "../content/AddImage";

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
    <div className="flex flex-wrap gap-2 items-center">
      <button
        className="tiptap-button"
        onClick={() => editor.chain().focus().undo().run()}
        disabled={!editorState.canUndo}
      >
        {Icons.Editor.Undo}
      </button>
      <button
        className="tiptap-button"
        onClick={() => editor.chain().focus().redo().run()}
        disabled={!editorState.canRedo}
      >
        {Icons.Editor.Redo}
      </button>
      <div className="tiptap-separator"></div>
      <div className="relative inline-block">
        <div
          className="tiptap-button flex flex-row items-center justify-center"
          onClick={() => setOpenHeading(!openHeading)}
        >
          <div>{headingIcon}</div>
          <div className="w-1/4 ">{Icons.Editor.Dropdown}</div>
        </div>
        {openHeading && (
          <div
            className="absolute z-50 shadow-lg bg-stone-50 flex
           flex-col gap-2 p-2 border-1 border-gray-200 rounded-lg"
          >
            {/* heading1 */}
            <div
              className={`rounded-lg cursor:pointer hover:bg-gray-200
             text-sm flex items-center p-2 gap-1 ${
               editorState.isHeading1 ? "text-blue-700" : ""
             }`}
              onClick={() =>
                editor.chain().focus().toggleHeading({ level: 1 }).run()
              }
            >
              {Icons.Editor.Heading1}
              <span>Heading{"\u00A0"}1</span>
            </div>

            {/* Heading 2 */}
            <div
              className={`rounded-lg cursor:pointer hover:bg-gray-200
             text-sm flex items-center p-2 gap-1 ${
               editorState.isHeading2 ? "text-blue-700" : ""
             }`}
              onClick={() =>
                editor.chain().focus().toggleHeading({ level: 2 }).run()
              }
            >
              {Icons.Editor.Heading2}
              <span>Heading{"\u00A0"}2</span>
            </div>

            <div
              className={`rounded-lg cursor:pointer hover:bg-gray-200
             text-sm flex items-center p-2 gap-1 ${
               editorState.isHeading3 ? "text-blue-700" : ""
             }`}
              onClick={() =>
                editor.chain().focus().toggleHeading({ level: 3 }).run()
              }
            >
              {Icons.Editor.Heading3}
              <span>Heading{"\u00A0"}3</span>
            </div>

            <div
              className={`rounded-lg cursor:pointer hover:bg-gray-200
             text-sm flex items-center p-2 gap-1 ${
               editorState.isHeading4 ? "text-blue-700" : ""
             }`}
              onClick={() =>
                editor.chain().focus().toggleHeading({ level: 4 }).run()
              }
            >
              {Icons.Editor.Heading4}
              <span>Heading{"\u00A0"}4</span>
            </div>
            <div
              className={`rounded-lg cursor:pointer hover:bg-gray-200
             text-sm flex items-center p-2 gap-1 ${
               editorState.isHeading5 ? "text-blue-700" : ""
             }`}
              onClick={() =>
                editor.chain().focus().toggleHeading({ level: 5 }).run()
              }
            >
              {Icons.Editor.Heading5}
              <span>Heading{"\u00A0"}5</span>
            </div>
            <div
              className={`rounded-lg cursor:pointer hover:bg-gray-200
             text-sm flex items-center p-2 gap-1 ${
               editorState.isHeading6 ? "text-blue-700" : ""
             }`}
              onClick={() =>
                editor.chain().focus().toggleHeading({ level: 6 }).run()
              }
            >
              {Icons.Editor.Heading6}
              <span>Heading{"\u00A0"}6</span>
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
      <div className=" relative inline-block">
        <div
          className="tiptap-button flex flex-row items-center justify-center"
          onClick={() => setOpenList(!openList)}
        >
          <div>{listIcon}</div>
          <div className="w-1/4">{Icons.Editor.Dropdown}</div>
        </div>
        {openList && (
          <div
            className="absolute z-50 shadow-lg bg-stone-50 flex
           flex-col gap-2 p-2 border-1 border-gray-200 rounded-lg"
          >
            <div
              className={`rounded-lg cursor:pointer hover:bg-gray-200
             text-sm flex items-center p-2 gap-1 ${
               editorState.isBulletList ? "text-blue-700" : ""
             }`}
              onClick={() => editor.chain().focus().toggleBulletList().run()}
            >
              {Icons.Editor.BulletList}
              <span>Bullet{"\u00A0"}List</span>
            </div>
            <div
              className={`rounded-lg cursor:pointer hover:bg-gray-200
             text-sm flex items-center p-2 gap-1 ${
               editorState.isOrderedList ? "text-blue-700" : ""
             }`}
              onClick={() => editor.chain().focus().toggleOrderedList().run()}
            >
              {Icons.Editor.OrderedList}
              <span>Ordered{"\u00A0"}List</span>
            </div>
            <div
              className={`rounded-lg cursor:pointer hover:bg-gray-200
             text-sm flex items-center p-2 gap-1 ${
               editorState.isTaskList ? "text-blue-700" : ""
             }`}
              onClick={() => editor.chain().focus().toggleTaskList().run()}
            >
              {Icons.Editor.TaskList}
              <span>Task{"\u00A0"}List</span>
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

      <button
        className={`tiptap-button ${
          editorState.isBlockquote ? "tiptap-is-active" : ""
        }`}
        onClick={() => editor.chain().focus().toggleBlockquote().run()}
      >
        {Icons.Editor.Blockquote}
      </button>
      <button
        className={`tiptap-button ${
          editorState.isCodeBlock ? "tiptap-is-active" : ""
        }`}
        onClick={() => editor.chain().focus().toggleCodeBlock().run()}
      >
        {Icons.Editor.CodeBlock}
      </button>
      <div className="tiptap-separator"></div>
      <button
        className={`tiptap-button ${
          editorState.isBold ? "tiptap-is-active" : ""
        }`}
        onClick={() => editor.chain().focus().toggleBold().run()}
      >
        {Icons.Editor.Bold}
      </button>
      <button
        className={`tiptap-button ${
          editorState.isItalic ? "tiptap-is-active" : ""
        }`}
        onClick={() => editor.chain().focus().toggleItalic().run()}
      >
        {Icons.Editor.Italic}
      </button>
      <button
        className={`tiptap-button ${
          editorState.isStrike ? "tiptap-is-active" : ""
        }`}
        onClick={() => editor.chain().focus().toggleStrike().run()}
      >
        {Icons.Editor.Strike}
      </button>
      <button
        className={`tiptap-button ${
          editorState.isCode ? "tiptap-is-active" : ""
        }`}
        onClick={() => editor.chain().focus().toggleCode().run()}
      >
        {Icons.Editor.Code}
      </button>
      <button
        className={`tiptap-button ${
          editorState.isUnderline ? "tiptap-is-active" : ""
        }`}
        onClick={() => editor.chain().focus().toggleUnderline().run()}
      >
        {Icons.Editor.Underline}
      </button>
      <div className="relative inline-block">
        <button
          className={`tiptap-button ${
            editorState.isHighlight ? "tiptap-is-active" : ""
          }`}
          onClick={() => {
            setOpenHighlight(!openHighlight);
            console.log("highlight");
          }}
        >
          {Icons.Editor.Highlight}
        </button>
        {openHighlight && (
          <div
            className="absolute flex items-center left-0 z-50 border-gray-200 
          border-1 gap-1 bg-stone-50 p-1 pl-2 pr-2 rounded-full shadow-lg"
          >
            {highlightColors.map((c) => (
              <div className="p-1 hover:bg-gray-200 align-center rounded-full flex items-center justify-center">
                <button
                  key={c.color}
                  className="w-6 h-6 rounded-full cursor-pointer border-1"
                  style={{ backgroundColor: c.color, borderColor: c.border }}
                  onClick={() => {
                    editor
                      .chain()
                      .focus()
                      .toggleHighlight({ color: c.color })
                      .run();
                    setOpenHighlight(false);
                  }}
                />
              </div>
            ))}
            <div className="tiptap-separator"></div>
            <div className="p-1 hover:bg-gray-200 align-center rounded-full flex items-center justify-center">
              <button
                className="w-6 h-6 rounded-full bg-white hover:bg-gray-200 cursor-pointer"
                onClick={() => {
                  editor.chain().focus().unsetHighlight().run();
                  setOpenHighlight(false);
                }}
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
        className={`tiptap-button ${
          editorState.isLink ? "tiptap-is-active" : ""
        }`}
        onClick={setLink}
      >
        {Icons.Editor.Link}
      </button>
      <div className="tiptap-separator"></div>
      <button
        className={`tiptap-button ${
          editorState.isSuperscript ? "tiptap-is-active" : ""
        }`}
        onClick={() => editor.chain().focus().toggleSuperscript().run()}
      >
        {Icons.Editor.Superscript}
      </button>
      <button
        className={`tiptap-button ${
          editorState.isSubscript ? "tiptap-is-active" : ""
        }`}
        onClick={() => editor.chain().focus().toggleSubscript().run()}
      >
        {Icons.Editor.Subscript}
      </button>
      <div className="tiptap-separator"></div>
      <button
        className={`tiptap-button ${
          editorState.isAlignLeft ? "tiptap-is-active" : ""
        }`}
        onClick={() => editor.chain().focus().setTextAlign("left").run()}
      >
        {Icons.Editor.AlignLeft}
      </button>
      <button
        className={`tiptap-button ${
          editorState.isAlignCenter ? "tiptap-is-active" : ""
        }`}
        onClick={() => editor.chain().focus().setTextAlign("center").run()}
      >
        {Icons.Editor.AlignCenter}
      </button>
      <button
        className={`tiptap-button ${
          editorState.isAlignRight ? "tiptap-is-active" : ""
        }`}
        onClick={() => editor.chain().focus().setTextAlign("right").run()}
      >
        {Icons.Editor.AlignRight}
      </button>
      <button
        className={`tiptap-button ${
          editorState.isAlignJustify ? "tiptap-is-active" : ""
        }`}
        onClick={() => editor.chain().focus().setTextAlign("justify").run()}
      >
        {Icons.Editor.AlignJustify}
      </button>
      <div className="tiptap-separator"></div>
      <div
        className="tiptap-button flex items-center justify-between"
        onClick={() => setAddImage(!addImage)}
      >
        <div>{Icons.Editor.AddImage}</div>
        <span className="pr-2">Add</span>
      </div>
      {addImage && <AddImage editor={editor} />}
      {addImage && (
        <div
          className="fixed top-0 left-0 w-screen h-screen z-59"
          onClick={() => setAddImage(false)}
        ></div>
      )}
      <button
        onClick={() => {
          const url = prompt("Nhập image URL:");
          if (url)
            editor.commands.setResizableImage({
              src: url,
              width: "50%",
              caption: "Image caption",
            });
        }}
      >
        Add Image
      </button>
      <button
        onClick={() => {
          const url = prompt("Nhập video URL:");
          if (url)
            editor.commands.setVideo({
              src: url,
              controls: true,
              width: "33.33%",
              align: "center",
            });
        }}
      >
        Add Video
      </button>
    </div>
  );
}

export default Menubar;
