import { useState } from "react";
import { useRoute } from "wouter";
import { Button } from "@/components/ui/button";
import { Plus } from "lucide-react";
import ThreadList from "@/components/ThreadList";
import NewThreadForm from "@/components/NewThreadForm";
import { Thread } from "@/components/ThreadCard";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Board } from "@shared/schema";

interface ThreadWithReplyCount extends Thread {
  replyCount: number;
}

export default function BoardPage() {
  const [, params] = useRoute("/board/:code");
  const boardCode = params?.code || '';
  const { toast } = useToast();
  
  const [isNewThreadOpen, setIsNewThreadOpen] = useState(false);

  const { data: boards } = useQuery<Board[]>({
    queryKey: ['/api/boards'],
  });

  const { data: threads, isLoading } = useQuery<ThreadWithReplyCount[]>({
    queryKey: ['/api/boards', boardCode, 'threads'],
    enabled: !!boardCode,
  });

  const createThreadMutation = useMutation({
    mutationFn: async (data: { title: string; content: string; image?: File }) => {
      return apiRequest('POST', `/api/boards/${boardCode}/threads`, {
        title: data.title,
        content: data.content,
        imageUrl: null,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/boards', boardCode, 'threads'] });
      setIsNewThreadOpen(false);
      toast({
        title: "Hilo creado",
        description: "Tu hilo ha sido publicado exitosamente",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudo crear el hilo",
        variant: "destructive",
      });
    },
  });

  const board = boards?.find(b => b.code === boardCode);

  if (!board && !isLoading) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold">Tablón no encontrado</h1>
      </div>
    );
  }

  if (!board) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        Cargando...
      </div>
    );
  }

  const mappedThreads: Thread[] = (threads || []).map(t => ({
    id: t.id,
    boardCode: t.boardCode,
    title: t.title,
    content: t.content,
    imageUrl: t.imageUrl || undefined,
    replyCount: t.replyCount,
    timestamp: new Date(t.timestamp),
  }));

  return (
    <div className="max-w-4xl mx-auto space-y-4">
      <div className="flex items-center justify-between mb-1">
        <div>
          <h1 className="text-3xl font-bold">
            <span className="text-primary font-mono bg-primary/10 px-3 py-1 rounded">/{board.code}/</span>
            <span className="ml-2">{board.name}</span>
          </h1>
          <p className="text-muted-foreground mt-2 font-medium">{board.description}</p>
        </div>
        <Button onClick={() => setIsNewThreadOpen(true)} data-testid="button-new-thread" size="lg" className="font-bold">
          <Plus className="h-5 w-5 mr-2" />
          Nuevo Hilo
        </Button>
      </div>

      {isLoading ? (
        <div className="text-center py-12 text-muted-foreground">
          Cargando hilos...
        </div>
      ) : (
        <ThreadList threads={mappedThreads} />
      )}

      <Dialog open={isNewThreadOpen} onOpenChange={setIsNewThreadOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>Crear nuevo hilo en /{board.code}/</DialogTitle>
          </DialogHeader>
          <NewThreadForm
            boardCode={board.code}
            onSubmit={(data) => createThreadMutation.mutate(data)}
            onCancel={() => setIsNewThreadOpen(false)}
          />
        </DialogContent>
      </Dialog>
    </div>
  );
}
