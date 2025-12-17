import React, { useEffect, useRef, useState } from "react";
import { FaCloudUploadAlt, FaFile, FaCheck, FaTimes } from "react-icons/fa";
import { HiOutlineDocumentAdd } from "react-icons/hi";

export type ResourceResult = {
  file: File | null;
  title: string;
};

type AddResourceModalProps = {
  open: boolean;
  onClose: () => void;
  onSubmit: (result: ResourceResult) => void;
  accept?: string; // application/pdf"
  initialTitle?: string;
  okLabel?: string;
  cancelLabel?: string;
  isUploading?: boolean;
  uploadProgress?: number;
};

export default function AddResourceModal({
  open,
  onClose,
  onSubmit,
  accept = "",
  initialTitle = "",
  okLabel = "Upload",
  cancelLabel = "Cancel",
  isUploading = false,
  uploadProgress = 0,
}: AddResourceModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState<string>(initialTitle);
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const titleInputRef = useRef<HTMLInputElement | null>(null);
  const overlayRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (open) {
      setFile(null);
      setTitle(initialTitle);
      // focus title after small delay
      setTimeout(() => titleInputRef.current?.focus(), 50);
      // lock scroll
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open, initialTitle]);

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (!open || isUploading) return;
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
      if (
        e.key === "Enter" &&
        (e.ctrlKey || e.metaKey === false) &&
        document.activeElement !== fileInputRef.current
      ) {
        // if Enter pressed outside file input, submit (optional)
        e.preventDefault();
        handleSubmit();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, title, file, isUploading]);

  const handleChooseFile = () => {
    fileInputRef.current?.click();
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const f = e.dataTransfer.files[0];
    if (f) {
      setFile(f);
      if (!title) {
        const name = f.name.replace(/\.[^/.]+$/, "");
        setTitle(name);
        setTimeout(() => titleInputRef.current?.focus(), 50);
      }
    }
  };

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files && e.target.files[0] ? e.target.files[0] : null;
    setFile(f);
    // if title is empty, populate with filename (without extension)
    if (f && !title) {
      const name = f.name.replace(/\.[^/.]+$/, "");
      setTitle(name);
      // focus title so user can edit
      setTimeout(() => titleInputRef.current?.focus(), 50);
    }
  };

  const handleSubmit = () => {
    if (!file) {
      alert("Please choose a file.");
      return;
    }
    if (!title.trim()) {
      alert("Please enter a name for the file.");
      titleInputRef.current?.focus();
      return;
    }
    onSubmit({ file, title: title.trim() });
    // Don't call onClose() here - let parent handle closing after upload completes
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current && !isUploading) onClose();
  };

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      onMouseDown={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm"
      aria-modal="true"
      role="dialog"
    >
      <div className="bg-white rounded-2xl w-full max-w-md shadow-2xl mx-4 overflow-hidden animate-scale-in">
        {/* Header */}
        <div className="bg-gradient-to-r from-blue-500 to-purple-600 px-6 py-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white/20 backdrop-blur rounded-xl flex items-center justify-center">
              <HiOutlineDocumentAdd className="w-5 h-5 text-white" />
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white">Add Resource</h3>
              <p className="text-white/70 text-sm">Upload a file to this node</p>
            </div>
          </div>
        </div>

        <div className="p-6 space-y-5">
          {/* Drag & Drop Zone */}
          <div
            onDragOver={handleDragOver}
            onDragLeave={handleDragLeave}
            onDrop={handleDrop}
            onClick={handleChooseFile}
            className={`relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-all duration-300 ${
              isDragging
                ? "border-blue-500 bg-blue-50 scale-[1.02]"
                : file
                ? "border-green-400 bg-green-50"
                : "border-gray-300 bg-gray-50 hover:border-blue-400 hover:bg-blue-50/50"
            }`}
          >
            {file ? (
              <div className="flex flex-col items-center gap-3">
                <div className="w-14 h-14 bg-green-100 rounded-full flex items-center justify-center">
                  <FaCheck className="w-6 h-6 text-green-500" />
                </div>
                <div>
                  <p className="font-medium text-gray-800">{file.name}</p>
                  <p className="text-sm text-gray-500">{(file.size / 1024).toFixed(1)} KB</p>
                </div>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setFile(null);
                  }}
                  className="text-sm text-red-500 hover:text-red-600 flex items-center gap-1"
                >
                  <FaTimes className="w-3 h-3" />
                  Remove file
                </button>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-3">
                <div className={`w-14 h-14 rounded-full flex items-center justify-center transition-colors ${
                  isDragging ? "bg-blue-100" : "bg-gray-200"
                }`}>
                  <FaCloudUploadAlt className={`w-7 h-7 transition-colors ${
                    isDragging ? "text-blue-500" : "text-gray-400"
                  }`} />
                </div>
                <div>
                  <p className="font-medium text-gray-700">
                    {isDragging ? "Drop your file here" : "Drag & drop your file here"}
                  </p>
                  <p className="text-sm text-gray-500 mt-1">or click to browse</p>
                </div>
                <span className="px-3 py-1 bg-gray-200 text-gray-600 text-xs rounded-full">
                  PDF files supported
                </span>
              </div>
            )}
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={onFileChange}
              accept={accept}
            />
          </div>

          {/* Title Input */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Resource Name
            </label>
            <div className="relative">
              <FaFile className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
              <input
                ref={titleInputRef}
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                disabled={isUploading}
                className="w-full pl-10 pr-4 py-3 border border-gray-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition-all disabled:bg-gray-100 disabled:cursor-not-allowed"
                placeholder="Enter a name for this resource"
              />
            </div>
          </div>

          {/* Upload Progress */}
          {isUploading && (
            <div className="space-y-2">
              <div className="flex justify-between text-sm">
                <span className="text-gray-600">Uploading...</span>
                <span className="text-blue-600 font-medium">{uploadProgress}%</span>
              </div>
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-blue-500 to-purple-500 rounded-full transition-all duration-300 relative"
                  style={{ width: `${uploadProgress}%` }}
                >
                  <div className="absolute inset-0 bg-white/30 animate-shimmer"></div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            disabled={isUploading}
            className="px-5 py-2.5 rounded-xl text-sm font-medium text-gray-700 bg-white border border-gray-200 hover:bg-gray-100 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            disabled={isUploading || !file}
            className="px-5 py-2.5 rounded-xl text-sm font-medium text-white bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 transition-all shadow-md hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
          >
            {isUploading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                Uploading...
              </>
            ) : (
              <>
                <FaCloudUploadAlt className="w-4 h-4" />
                {okLabel}
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
