import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { ImagePlus, X } from "lucide-react";
import { useState } from "react";

interface ReplyFormProps {
  threadId: string;
  onSubmit?: (data: { content: string; image?: File }) => void;
}

export default function ReplyForm({ threadId, onSubmit }: ReplyFormProps) {
  const [content, setContent] = useState("");
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [imageFile, setImageFile] = useState<File | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      setImageFile(file);
      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = () => {
    setImagePreview(null);
    setImageFile(null);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log('Posting reply:', { content, image: imageFile });
    onSubmit?.({ content, image: imageFile || undefined });
    setContent("");
    setImagePreview(null);
    setImageFile(null);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3">
      <div>
        <Label htmlFor="reply-content">Tu respuesta</Label>
        <Textarea
          id="reply-content"
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Escribe tu respuesta..."
          rows={4}
          data-testid="input-reply-content"
          required
        />
      </div>

      <div className="flex items-center gap-2">
        {!imagePreview ? (
          <label htmlFor="reply-image">
            <Button
              type="button"
              variant="outline"
              size="sm"
              className="cursor-pointer"
              asChild
            >
              <span>
                <ImagePlus className="h-4 w-4 mr-2" />
                Añadir imagen
              </span>
            </Button>
            <input
              id="reply-image"
              type="file"
              accept="image/*"
              onChange={handleImageChange}
              className="hidden"
              data-testid="input-reply-image"
            />
          </label>
        ) : (
          <div className="relative inline-block">
            <img
              src={imagePreview}
              alt="Preview"
              className="h-20 rounded-md"
            />
            <Button
              type="button"
              variant="destructive"
              size="icon"
              className="absolute -top-2 -right-2 h-6 w-6"
              onClick={handleRemoveImage}
              data-testid="button-remove-reply-image"
            >
              <X className="h-3 w-3" />
            </Button>
          </div>
        )}
        
        <Button type="submit" data-testid="button-submit-reply" className="ml-auto">
          Responder
        </Button>
      </div>
    </form>
  );
}
