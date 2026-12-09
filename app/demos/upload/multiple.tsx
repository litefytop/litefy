"use client";

import * as React from "react";
import { X } from "@/components/icons";
import { useUploadMonitor, type UploadActions } from "@/ui";
import { Button, Progress, Upload } from "@/ui/skins";
import { useMockUploadXhr } from "./mock-upload-xhr";

export default function Demo() {
  const actionsRef = React.useRef<UploadActions | null>(null);
  const upload = useUploadMonitor({ action: "mock://upload" });
  useMockUploadXhr();

  const openPreview = (item: (typeof upload.fileList)[number]) => {
    const url = URL.createObjectURL(item.file);
    window.open(url, "_blank", "noopener,noreferrer");
    setTimeout(() => URL.revokeObjectURL(url), 60_000);
  };

  return (
    <div className="flex flex-col gap-3 mx-auto">
      <Upload
        multiple
        maxCount={5}
        accept="image/*,.pdf"
        maxSize={2 * 1024 * 1024}
        actionsRef={actionsRef}
        onFilesAccepted={upload.acceptFiles}
        onFileRemove={upload.removeItem}
      />

      {upload.fileList.length === 0 ? (
        <div>No files</div>
      ) : (
        <ul className="m-0 list-none p-0">
          {upload.fileList.map((item) => (
            <li key={item.uid} className="flex items-center gap-x-3 border-b-hair border-border py-2 last:border-b-0">
              {item.status === "uploading" ? (
                <Progress
                  aria-label={`Uploading ${item.file.name}`}
                  current={item.progress}
                  className="flex-1"
                />
              ) : (
                <Button
                  data-variant="text"
                  className="flex-1 justify-start"
                  onClick={() => openPreview(item)}
                >
                  {item.file.name}
                </Button>
              )}
              <Button
                data-variant="text"
                icon={<X />}
                aria-label={`Remove ${item.file.name}`}
                onClick={() => actionsRef.current?.remove(item.uid)}
              />
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
