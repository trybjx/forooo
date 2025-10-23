import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { ImagePlus, X } from "lucide-react";
import { useState } from "react";

interface NewThreadFormProps {
  boardCode: string;
  onSubmit?: (data: { title: string; content: string; image?: File }) => void;
  onCancel?: () => void;
}

export default function NewThreadForm({ boardCode, onSubmit, onCancel }: NewThreadFormProps) {
  const [title, setTitle] = useState("");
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
    console.log('Creating thread:', { title, content, image: imageFile });
    onSubmit?.({ title, content, image: imageFile || undefined });
  };

  return (
    <Card className="p-4">
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <Label htmlFor="thread-title">Título</Label>
          <Input
            id="thread-title"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Escribe un título para tu hilo..."
            data-testid="input-thread-title"
            required
          />
        </div>

        <div>
          <Label htmlFor="thread-content">Contenido</Label>
          <Textarea
            id="thread-content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="¿Qué quieres compartir?"
            rows={6}
            data-testid="input-thread-content"
            required
          />
        </div>

        <div>
          <Label htmlFor="thread-image">Imagen (opcional)</Label>
          <div className="mt-2">
            {!imagePreview ? (
              <label
                htmlFor="thread-image"
                className="flex items-center justify-center w-full h-32 border-2 border-dashed rounded-md cursor-pointer hover-elevate"
              >
                <div className="text-center">
                  <ImagePlus className="mx-auto h-8 w-8 text-muted-foreground mb-2" />
                  <span className="text-sm text-muted-foreground">
                    Haz clic para subir una imagen
                  </span>
                </div>
                <input
                  id="thread-image"
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
                  className="hidden"
                  data-testid="input-thread-image"
                />
              </label>
            ) : (
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Preview"
                  className="max-h-64 rounded-md mx-auto"
                />
                <Button
                  type="button"
                  variant="destructive"
                  size="icon"
                  className="absolute top-2 right-2"
                  onClick={handleRemoveImage}
                  data-testid="button-remove-image"
                >
                  <X className="h-4 w-4" />
                </Button>
              </div>
            )}
          </div>
        </div>

        <div className="flex gap-2 justify-end">
          {onCancel && (
            <Button
              type="button"
              variant="outline"
              onClick={onCancel}
              data-testid="button-cancel-thread"
            >
              Cancelar
            </Button>
          )}
          <Button type="submit" data-testid="button-submit-thread">
            Crear Hilo
          </Button>
        </div>
      </form>
    </Card>
  );
}
