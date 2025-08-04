import { useState } from "react";
import { Editor } from "@tiptap/react";

function AddImage({ editor }: { editor: Editor }) {
  const [isDragging, setIsDragging] = useState(false);

  if (!editor) return null;

  const handleImageUpload = (file: File) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        const { from, to } = editor.state.selection; // lấy vị trí con trỏ
        editor
          .chain()
          .focus()
          .insertContentAt(
            { from, to },
            { type: "image", attrs: { src: reader.result } }
          )
          .run();
      }
    };
    reader.readAsDataURL(file);
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleDrop = (e: any) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files.length > 0) {
      handleImageUpload(e.dataTransfer.files[0]);
    }
  };

  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  const handleFileSelect = (e: any) => {
    if (e.target.files.length > 0) {
      handleImageUpload(e.target.files[0]);
    }
  };

  return (
    <div
      className={`border-2 border-dashed rounded-lg p-6 text-center transition fixed bg-gray-500 
        fixed top-5 w-120 h-50 z-60 left-1/2 -translate-x-1/2
        ${isDragging ? "border-purple-500 bg-purple-50" : "border-gray-500"}`}
      onDragOver={(e) => {
        e.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={handleDrop}
    >
      <input
        type="file"
        accept="image/*"
        className="hidden"
        id="file-upload"
        onChange={handleFileSelect}
      />
      <label htmlFor="file-upload" className="cursor-pointer"></label>
    </div>
  );
}

export default AddImage;
