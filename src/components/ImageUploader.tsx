"use client";

import { useCallback, useState } from "react";
import { useDropzone } from "react-dropzone";
import { Upload, X, ImageIcon } from "lucide-react";

interface Props {
  onImageSelect: (base64: string) => void;
  preview: string | null;
  onClear: () => void;
}

/**
 * 문제 이미지 업로드 컴포넌트 (드래그앤드롭 지원)
 */
export default function ImageUploader({ onImageSelect, preview, onClear }: Props) {
  const [isDragging, setIsDragging] = useState(false);

  const onDrop = useCallback(
    (files: File[]) => {
      const file = files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const result = e.target?.result as string;
        onImageSelect(result);
      };
      reader.readAsDataURL(file);
    },
    [onImageSelect]
  );

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { "image/*": [".png", ".jpg", ".jpeg", ".gif", ".webp"] },
    maxFiles: 1,
    onDragEnter: () => setIsDragging(true),
    onDragLeave: () => setIsDragging(false),
    onDropAccepted: () => setIsDragging(false),
  });

  if (preview) {
    return (
      <div className="relative rounded-2xl overflow-hidden border-2 border-gray-200 shadow-md">
        <img src={preview} alt="업로드된 문제" className="w-full max-h-80 object-contain bg-gray-50" />
        <button
          onClick={onClear}
          className="absolute top-2 right-2 bg-white rounded-full p-1.5 shadow-md hover:bg-gray-100 transition-colors"
        >
          <X size={18} className="text-gray-400" />
        </button>
        <div className="absolute bottom-2 left-2 bg-white/90 rounded-full px-3 py-1 text-xs text-gray-600 font-medium shadow">
          ✓ 이미지 업로드 완료
        </div>
      </div>
    );
  }

  return (
    <div
      {...getRootProps()}
      className={`border-2 border-dashed rounded-2xl p-10 text-center cursor-pointer transition-all duration-200
        ${isDragging ? "border-gray-400 bg-gray-50 scale-[1.01]" : "border-gray-200 bg-gray-50/40 hover:bg-gray-50 hover:border-gray-300"}`}
    >
      <input {...getInputProps()} />
      <div className="flex flex-col items-center gap-3">
        <div className="w-16 h-16 rounded-full bg-gray-100 flex items-center justify-center">
          {isDragging ? (
            <ImageIcon size={32} className="text-gray-400" />
          ) : (
            <Upload size={32} className="text-gray-400" />
          )}
        </div>
        <div>
          <p className="font-semibold text-gray-700">
            {isDragging ? "여기에 놓으세요!" : "문제 사진을 업로드하세요"}
          </p>
          <p className="text-sm text-gray-400 mt-1">클릭하거나 드래그해서 올려주세요</p>
          <p className="text-xs text-gray-300 mt-0.5">PNG, JPG, JPEG, WEBP 지원</p>
        </div>
      </div>
    </div>
  );
}
