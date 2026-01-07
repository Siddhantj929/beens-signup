import { useRef, useState, useImperativeHandle, forwardRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { X, Loader2 } from "lucide-react";

const MAX_FILES = 3;

type ImageItem = {
  id: string;
  url?: string;
  uploading: boolean;
};

const uploadToCloudinary = async (file: File) => {
  const formData = new FormData();
  formData.append("file", file);
  formData.append("upload_preset", "beens-app");

  const res = await fetch(
    "https://api.cloudinary.com/v1_1/dfu4lbv2l/image/upload",
    {
      method: "POST",
      body: formData,
    }
  );
  return res.json();
};

export const ImageUploader = forwardRef<
  { getImages: () => (string | undefined)[] },
  { disabled?: boolean }
>(({ disabled }, ref) => {
  const [images, setImages] = useState<ImageItem[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  // Expose getImages method to parent via ref
  useImperativeHandle(ref, () => ({
    getImages: () =>
      images.filter((img) => !img.uploading).map((img) => img.url),
  }));

  const handleAdd = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (disabled) return;

    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    const remaining = MAX_FILES - images.length;
    const selected = files.slice(0, remaining);

    selected.forEach(async (file) => {
      const tempId = crypto.randomUUID();
      // show spinner box immediately
      setImages((prev) => [...prev, { id: tempId, uploading: true }]);

      const result = await uploadToCloudinary(file);
      setImages((prev) =>
        prev.map((img) =>
          img.id === tempId
            ? { id: tempId, url: result.secure_url, uploading: false }
            : img
        )
      );
    });
  };

  const removeImage = (id: string) => {
    if (disabled) return;
    setImages((prev) => prev.filter((img) => img.id !== id));
  };

  return (
    <div className="space-y-2 relative">
      <Button
        type="button"
        variant="outline"
        className="w-full"
        onClick={() => inputRef.current?.click()}
        disabled={disabled || images.length >= MAX_FILES}
      >
        Upload images
      </Button>

      <Input
        ref={inputRef}
        type="file"
        accept="image/*"
        multiple
        className="hidden"
        onChange={handleAdd}
        disabled={disabled || images.length >= MAX_FILES}
      />

      <p className="text-xs text-muted-foreground absolute -top-6 right-0 mb-1">
        {images.length}/{MAX_FILES}
      </p>

      {/* Preview Grid */}
      <div className="grid grid-cols-3 gap-3">
        {images.map((img) => (
          <div
            key={img.id}
            className="relative aspect-square rounded-md border flex items-center justify-center overflow-hidden group"
          >
            {img.uploading ? (
              <div className="flex items-center justify-center w-full h-full bg-muted">
                <Loader2 className="h-6 w-6 animate-spin text-muted-foreground" />
              </div>
            ) : (
              <>
                <img src={img.url} className="h-full w-full object-cover" />
                <Button
                  type="button"
                  size="icon"
                  className="absolute top-1 right-1 h-6 w-6 rounded-full bg-black/80 hover:bg-black text-white p-0 opacity-0 group-hover:opacity-100 transition"
                  onClick={() => removeImage(img.id)}
                  disabled={disabled}
                >
                  <X className="h-3 w-3" />
                </Button>
              </>
            )}
          </div>
        ))}
      </div>
    </div>
  );
});
