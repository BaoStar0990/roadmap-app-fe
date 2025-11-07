import { useState, useEffect } from "react";
import type { Editor } from "@tiptap/react";
import { RoadmapService } from "../../../services/roadmap.service";

// Interface cho props của component
interface AddImageProps {
  editor: Editor | null;
  onClose: (close: boolean) => void;
}

interface PreviewImage {
  id: string;
  src: string;
  file: File;
}

function AddImage({ editor, onClose }: AddImageProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [previewImages, setPreviewImages] = useState<PreviewImage[]>([]);

  const [isAnimating, setIsAnimating] = useState(false);
  const [isClosing, setIsClosing] = useState(false);

  useEffect(() => {
    setIsAnimating(true);
  }, []);

  if (!editor) return null;

  const handleFiles = (files: FileList) => {
    Array.from(files).forEach((file) => {
      if (!file.type.startsWith("image/")) return;

      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === "string") {
          const newImage: PreviewImage = {
            id: `img-${Date.now()}-${Math.random()}`, // Tạo ID duy nhất
            src: reader.result,
            file: file,
          };
          setPreviewImages((prev) => [...prev, newImage]);
        }
      };
      reader.readAsDataURL(file);
    });
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragging(false);
    if (e.dataTransfer.files.length > 0) {
      handleFiles(e.dataTransfer.files);
    }
  };

  // Xử lý sự kiện chọn file từ input
  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    e.preventDefault();
    if (e.target.files && e.target.files.length > 0) {
      handleFiles(e.target.files);
      // Reset input để có thể chọn lại file giống nhau
      e.target.value = "";
    }
  };

  //  Xóa 1 ảnh xem trước
  const handleRemoveImage = (idToRemove: string) => {
    setPreviewImages((prev) => prev.filter((image) => image.id !== idToRemove));
  };

  const handleClose = () => {
    if (isClosing) return;

    setIsClosing(true);
    setPreviewImages([]);
    setIsAnimating(false);

    setTimeout(() => {
      onClose(false);
    }, 300);
  };

  const handleSubmit = async () => {
    if (previewImages.length === 0) {
      handleClose();
      return;
    }

    let insertPos = editor.state.selection.from;

    for (const image of previewImages) {
      try {
        const response = await RoadmapService.uploadFile(image.file);
        if (response.result?.url) {
          editor
            .chain()
            .focus()
            .insertContentAt(insertPos, {
              type: "imageNode",
              attrs: {
                id: image.id,
                src: response.result.url,
                width: "50%",
                caption: response.result.originalFileName,
              },
            })
            .run();

          insertPos = insertPos + 1;
        }
      } catch (err) {
        console.error(err);
      }
    }
    handleClose();
  };

  const handleCancel = () => {
    handleClose();
  };

  return (
    // Lớp nền mờ cho modal
    <div
      className={`
        fixed inset-0 z-50 flex items-start mt-5 justify-center
        transition-opacity duration-300 ease-in-out
        ${isAnimating ? "opacity-100" : "opacity-0"}
      `}
      onClick={handleCancel}
    >
      <div
        className={`
          relative bg-white rounded-lg shadow-xl transition-all w-full max-w-lg
          duration-300 ease-out
          ${
            isAnimating
              ? "opacity-100 translate-y-0"
              : "opacity-0 -translate-y-20"
          }
        `}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Vùng kéo thả */}
        <div
          className={`p-6 border-2 border-dashed rounded-t-lg text-center transition-colors
                     ${
                       isDragging
                         ? "border-purple-500 bg-purple-50"
                         : "border-gray-300"
                     }`}
          onDragEnter={(e: React.DragEvent<HTMLDivElement>) => {
            e.preventDefault();
            e.stopPropagation();
            setIsDragging(true);
          }}
          onDragOver={(e: React.DragEvent<HTMLDivElement>) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          onDragLeave={(e: React.DragEvent<HTMLDivElement>) => {
            e.preventDefault();
            e.stopPropagation();
            if (e.currentTarget.contains(e.relatedTarget as Node)) {
              return;
            }
            setIsDragging(false);
          }}
          onDrop={handleDrop}
        >
          <input
            type="file"
            accept="image/*"
            className="hidden"
            id="file-upload"
            onChange={handleFileSelect}
            multiple // Cho phép chọn nhiều file
          />
          <label htmlFor="file-upload" className="cursor-pointer">
            <p className="text-gray-700">Kéo thả ảnh vào đây</p>
            <p className="text-sm text-gray-500">hoặc</p>
            <span className="font-medium text-purple-600">
              Bấm để chọn file
            </span>
          </label>
        </div>

        {/* Khu vực hiển thị ảnh xem trước */}
        {previewImages.length > 0 && (
          <div className="p-4 border-t border-gray-200 max-h-60 overflow-y-auto">
            <p className="font-semibold mb-2">Ảnh đã chọn:</p>
            <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 gap-3">
              {previewImages.map((image) => (
                <div key={image.id} className="relative aspect-square">
                  <img
                    src={image.src}
                    alt="Preview"
                    className="w-full h-full object-cover rounded shadow-sm"
                  />
                  <button
                    onClick={() => handleRemoveImage(image.id)}
                    className="absolute -top-2 -right-2 bg-red-500 text-white rounded-full 
                               w-5 h-5 flex items-center justify-center text-xs font-bold
                               hover:bg-red-700 transition-colors"
                    title="Xóa ảnh"
                  >
                    X
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* Nút bấm (OKE, Hủy) */}
        <div className="flex justify-end gap-3 p-4 bg-gray-50 rounded-b-lg">
          <button
            type="button"
            className="px-4 py-2 bg-gray-200 text-gray-800 rounded-md text-sm
                       hover:bg-gray-300 transition-colors"
            onClick={handleCancel}
          >
            Hủy
          </button>
          <button
            type="button"
            className="px-4 py-2 bg-purple-600 text-white rounded-md text-sm 
                       hover:bg-purple-700 transition-colors
                       disabled:bg-gray-400 disabled:cursor-not-allowed"
            onClick={handleSubmit}
            disabled={previewImages.length === 0}
          >
            OKE
          </button>
        </div>
      </div>
    </div>
  );
}

export default AddImage;
