import { useRoute } from "wouter";
import ThreadView, { ThreadDetail } from "@/components/ThreadView";
import { useQuery, useMutation } from "@tanstack/react-query";
import { queryClient, apiRequest } from "@/lib/queryClient";
import { useToast } from "@/hooks/use-toast";
import { Thread, Reply } from "@shared/schema";

interface ThreadWithReplies extends Thread {
  replies: Reply[];
}

export default function ThreadPage() {
  const [, params] = useRoute("/board/:boardCode/thread/:threadId");
  const { toast } = useToast();

  const { data, isLoading } = useQuery<ThreadWithReplies>({
    queryKey: ['/api/threads', params?.threadId],
    enabled: !!params?.threadId,
  });

  const createReplyMutation = useMutation({
    mutationFn: async (replyData: { content: string; image?: File }) => {
      return apiRequest('POST', `/api/threads/${params?.threadId}/replies`, {
        content: replyData.content,
        imageUrl: null,
      });
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['/api/threads', params?.threadId] });
      queryClient.invalidateQueries({ queryKey: ['/api/boards', params?.boardCode, 'threads'] });
      toast({
        title: "Respuesta publicada",
        description: "Tu respuesta ha sido añadida al hilo",
      });
    },
    onError: () => {
      toast({
        title: "Error",
        description: "No se pudo publicar la respuesta",
        variant: "destructive",
      });
    },
  });

  if (!params?.boardCode || !params?.threadId) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold">Hilo no encontrado</h1>
      </div>
    );
  }

  if (isLoading) {
    return (
      <div className="text-center py-12 text-muted-foreground">
        Cargando hilo...
      </div>
    );
  }

  if (!data) {
    return (
      <div className="text-center py-12">
        <h1 className="text-2xl font-bold">Hilo no encontrado</h1>
      </div>
    );
  }

  const thread: ThreadDetail = {
    id: data.id,
    boardCode: data.boardCode,
    title: data.title,
    content: data.content,
    imageUrl: data.imageUrl || undefined,
    timestamp: new Date(data.timestamp),
    replies: data.replies.map(r => ({
      ...r,
      imageUrl: r.imageUrl || undefined,
      timestamp: new Date(r.timestamp),
    })),
  };

  return (
    <div className="max-w-4xl mx-auto">
      <ThreadView 
        thread={thread} 
        onReply={(data) => createReplyMutation.mutate(data)}
      />
    </div>
  );
}
