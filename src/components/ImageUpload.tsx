import { OurFileRouter } from "@/app/api/uploadthing/core";
import { UploadDropzone } from "@uploadthing/react";
import { XIcon } from "lucide-react";
import React from "react";

interface ImageUploadProps {
  onChange: (url: string) => void;
  value: string;
  endpoint: "postImage";
}

function ImageUpload({ endpoint, onChange, value }: ImageUploadProps) {
  if (value) {
    return (
      <div className="relative size-40">
        <img
          src={value}
          alt="Upload"
          className="rounded-md w-full h-full object-cover"
        />
        <button
          onClick={() => onChange("")}
          className="absolute top-0 right-0 p-1 bg-red-500 rounded-full shadow-sm"
          type="button"
        >
          <XIcon className="h-4 w-4 text-white" />
        </button>
      </div>
    );
  }

  return (
    <div className="w-25 flex items-center">
      <UploadDropzone<OurFileRouter, "postImage">
        endpoint={endpoint}
        onClientUploadComplete={(res) => {
          console.log("=== UPLOAD COMPLETE ===");
          console.log("Full response:", res);
          console.log("Response type:", typeof res);
          console.log("Is array:", Array.isArray(res));

          if (res && Array.isArray(res) && res.length > 0) {
            console.log("First item:", res[0]);
            console.log("URL from first item:", res[0]?.url);

            if (res[0]?.url) {
              console.log("Setting image URL:", res[0].url);
              onChange(res[0].url);
            } else {
              console.error("No URL found in response");
            }
          } else {
            console.error("Invalid response format:", res);
          }
        }}
        onUploadError={(error: Error) => {
          console.error("=== UPLOAD ERROR ===");
          console.error("Error details:", error);
          console.error("Error message:", error.message);
          console.error("Error stack:", error.stack);
          alert(`ERROR! ${error.message}`);
        }}
        onUploadBegin={(fileName) => {
          console.log("=== UPLOAD BEGIN ===");
          console.log("Uploading file:", fileName);
        }}
        onUploadProgress={(progress) => {
          console.log("Upload progress:", progress);
        }}
      />
    </div>
  );
}

export default ImageUpload;
