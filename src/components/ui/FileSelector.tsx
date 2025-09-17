"use client";

import { useState } from "react";

interface FileSelectorProps {
  onFileSelect: (file: File | null) => void;
}

export default function FileSelector({ onFileSelect }: FileSelectorProps) {
  const [fileName, setFileName] = useState<string>("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] ?? null;
    setFileName(file ? file.name : "");
    onFileSelect(file);
  };

  return (
    <div className="flex flex-col gap-2">
      <label
        htmlFor="file-upload"
        className="cursor-pointer rounded-lg border px-4 py-2 text-sm hover:bg-gray-100"
      >
        Choose File
      </label>
      <input
        id="file-upload"
        type="file"
        className="hidden"
        onChange={handleChange}
      />
      {fileName && <p className="text-sm text-gray-600">Selected: {fileName}</p>}
    </div>
  );
}
