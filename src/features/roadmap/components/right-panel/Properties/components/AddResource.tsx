import React, { useEffect, useRef, useState } from "react";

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
};

export default function AddResourceModal({
  open,
  onClose,
  onSubmit,
  accept = "",
  initialTitle = "",
  okLabel = "OK",
  cancelLabel = "Cancel",
}: AddResourceModalProps) {
  const [file, setFile] = useState<File | null>(null);
  const [title, setTitle] = useState<string>(initialTitle);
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
      if (!open) return;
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
  }, [open, title, file]);

  const handleChooseFile = () => {
    fileInputRef.current?.click();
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
    onClose();
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    if (e.target === overlayRef.current) onClose();
  };

  if (!open) return null;

  return (
    <div
      ref={overlayRef}
      onMouseDown={handleOverlayClick}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/40"
      aria-modal="true"
      role="dialog"
    >
      <div className="bg-white rounded-lg w-full max-w-md shadow-lg p-4 mx-4">
        <h3 className="text-lg font-semibold mb-3">Add Resource</h3>

        <div className="space-y-3">
          <div>
            <label className="block text-sm font-medium mb-1">File</label>
            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={handleChooseFile}
                className="px-3 py-1 rounded bg-blue-600 text-white text-sm hover:bg-blue-700"
              >
                Choose file
              </button>

              <div className="text-sm text-gray-700">
                {file ? (
                  <div>
                    <div className="font-medium">{file.name}</div>
                    <div className="text-xs text-gray-500">
                      {(file.size / 1024).toFixed(1)} KB
                    </div>
                  </div>
                ) : (
                  <span className="text-gray-400">No file chosen</span>
                )}
              </div>
            </div>
            <input
              ref={fileInputRef}
              type="file"
              className="hidden"
              onChange={onFileChange}
              accept={accept}
            />
          </div>

          <div>
            <label className="block text-sm font-medium mb-1">Name</label>
            <input
              ref={titleInputRef}
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-blue-200"
              placeholder="Enter a name for the file"
            />
          </div>
        </div>

        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={onClose}
            className="px-3 py-1 rounded border border-gray-300 text-sm hover:bg-gray-50"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={handleSubmit}
            className="px-3 py-1 rounded bg-blue-600 text-white text-sm hover:bg-blue-700"
          >
            {okLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
