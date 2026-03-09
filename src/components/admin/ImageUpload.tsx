import { useRef, useState, useCallback } from "react";
import { Upload, X, ImageIcon, AlertCircle } from "lucide-react";

interface ImageUploadProps {
  value: string;
  onChange: (url: string) => void;
  recommendedWidth?: number;
  recommendedHeight?: number;
  aspectRatio?: string;
  label?: string;
  /** Brief hint shown below the upload area */
  hint?: string;
}

const ImageUpload = ({
  value,
  onChange,
  recommendedWidth,
  recommendedHeight,
  aspectRatio,
  label,
  hint,
}: ImageUploadProps) => {
  const inputRef = useRef<HTMLInputElement>(null);
  const [uploadedRes, setUploadedRes] = useState<{ w: number; h: number } | null>(null);
  const [dragOver, setDragOver] = useState(false);

  const resolutionText =
    recommendedWidth && recommendedHeight
      ? `${recommendedWidth} × ${recommendedHeight}px`
      : aspectRatio
        ? `Aspect ratio ${aspectRatio}`
        : null;

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.startsWith("image/")) return;
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        // Read actual dimensions
        const img = new Image();
        img.onload = () => {
          setUploadedRes({ w: img.naturalWidth, h: img.naturalHeight });
        };
        img.src = dataUrl;
        onChange(dataUrl);
      };
      reader.readAsDataURL(file);
    },
    [onChange],
  );

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const resMatch =
    uploadedRes && recommendedWidth && recommendedHeight
      ? uploadedRes.w >= recommendedWidth * 0.9 && uploadedRes.h >= recommendedHeight * 0.9
      : null;

  return (
    <div>
      {label && (
        <label className="font-body text-[10px] tracking-[0.2em] uppercase text-muted-foreground mb-2 block">
          {label}
        </label>
      )}

      {/* Resolution recommendation badge */}
      {resolutionText && (
        <div className="flex items-center gap-2 mb-3">
          <ImageIcon size={12} className="text-accent" />
          <span className="font-body text-[10px] tracking-wider text-accent">
            Recommended: {resolutionText}
          </span>
        </div>
      )}

      {/* Upload area */}
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setDragOver(true);
        }}
        onDragLeave={() => setDragOver(false)}
        onDrop={handleDrop}
        onClick={() => inputRef.current?.click()}
        className={`relative cursor-pointer border-2 border-dashed rounded-sm transition-all duration-200 ${
          dragOver
            ? "border-accent bg-accent/5"
            : value
              ? "border-border hover:border-accent/40"
              : "border-border hover:border-accent/30 bg-secondary/20"
        }`}
      >
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleInputChange}
          className="hidden"
        />

        {value ? (
          <div className="relative group">
            <img
              src={value}
              alt="Preview"
              className="w-full rounded-sm object-cover"
              style={{
                maxHeight: 220,
                aspectRatio: aspectRatio || "auto",
              }}
            />
            {/* Overlay on hover */}
            <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/40 transition-colors duration-200 flex items-center justify-center rounded-sm">
              <span className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 font-body text-[10px] tracking-[0.2em] uppercase text-background flex items-center gap-2">
                <Upload size={14} />
                Replace Image
              </span>
            </div>
            {/* Remove button */}
            <button
              onClick={(e) => {
                e.stopPropagation();
                onChange("");
                setUploadedRes(null);
              }}
              className="absolute top-2 right-2 w-7 h-7 rounded-full bg-foreground/70 hover:bg-foreground flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            >
              <X size={12} className="text-background" />
            </button>
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-10 px-4">
            <div className="w-10 h-10 rounded-full border border-border flex items-center justify-center mb-3">
              <Upload size={16} className="text-muted-foreground" />
            </div>
            <p className="font-body text-xs text-muted-foreground">
              Click or drag & drop to upload
            </p>
            <p className="font-body text-[10px] text-muted-foreground/60 mt-1">
              JPG, PNG or WebP
            </p>
          </div>
        )}
      </div>

      {/* Uploaded image resolution info */}
      {uploadedRes && (
        <div className="mt-2 flex items-center gap-2">
          <span className="font-body text-[10px] text-muted-foreground">
            Uploaded: {uploadedRes.w} × {uploadedRes.h}px
          </span>
          {resMatch !== null && (
            resMatch ? (
              <span className="font-body text-[10px] text-emerald-500 flex items-center gap-1">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 inline-block" />
                Good fit
              </span>
            ) : (
              <span className="font-body text-[10px] text-amber-500 flex items-center gap-1">
                <AlertCircle size={10} />
                Size mismatch — may be cropped
              </span>
            )
          )}
        </div>
      )}

      {hint && (
        <p className="font-body text-[10px] text-muted-foreground/60 mt-1.5">{hint}</p>
      )}
    </div>
  );
};

export default ImageUpload;
