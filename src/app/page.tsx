"use client";

import { useState } from "react";
import FileSelector from "@/components/ui/FileSelector";
import { loadSaveFile } from "@/libs/sk-save-file-loader";
import {data} from "@/db/base-db"
import { Fleas } from "@/components/ui/Fleas";

export default function HomePage() {
  const [parsedSave, setParsedSave] = useState<any | null>(null);

  const handleFile = async (file: File | null) => {
    if (!file) return;
    try {
      const parsed = await loadSaveFile(file);
      setParsedSave(parsed);
    } catch (err) {
      console.error("Failed to load save:", err);
      alert("Invalid save file.");
    }
  };

  return (
    <div className="p-6">
      <h1 className="text-xl font-bold mb-4">Hollow Knight Save Loader</h1>
      <FileSelector onFileSelect={handleFile} />
      {parsedSave && (<>
        <Fleas fleaIds={data.fleaIds} parsedData={parsedSave} />
        {/* <pre className="mt-4 p-2 bg-gray-100 rounded text-xs overflow-x-auto">
          {JSON.stringify(parsedSave, null, 2)}
        </pre> */}
      </>)}
    </div>
  );
}
