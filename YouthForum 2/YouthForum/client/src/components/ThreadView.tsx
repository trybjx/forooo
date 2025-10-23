import { Card } from "@/components/ui/card";
import ReplyCard, { Reply } from "./ReplyCard";
import ReplyForm from "./ReplyForm";
import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "wouter";

export interface ThreadDetail {
  id: string;
  boardCode: string;
  title: string;
  content: string;
  imageUrl?: string;
  timestamp: Date;
  replies: Reply[];
}

interface ThreadViewProps {
  thread: ThreadDetail;
  onReply?: (data: { content: string; image?: File }) => void;
}

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return `hace ${diffInSeconds}s`;
  if (diffInSeconds < 3600) return `hace ${Math.floor(diffInSeconds / 60)}m`;
  if (diffInSeconds < 86400) return `hace ${Math.floor(diffInSeconds / 3600)}h`;
  return `hace ${Math.floor(diffInSeconds / 86400)}d`;
}

export default function ThreadView({ thread, onReply }: ThreadViewProps) {
  return (
    <div className="space-y-4">
      <Link href={`/board/${thread.boardCode}`}>
        <Button variant="ghost" size="sm" data-testid="button-back-to-board">
          <ArrowLeft className="h-4 w-4 mr-2" />
          Volver a /{thread.boardCode}/
        </Button>
      </Link>

      <Card className="p-4 bg-primary/5 border-l-4 border-l-primary">
        <div className="flex items-start justify-between mb-3">
          <h1 className="text-xl font-bold text-primary" data-testid="text-thread-title">
            {thread.title}
          </h1>
          <div className="flex items-center gap-2 text-xs">
            <span className="font-bold text-primary">Anónimo</span>
            <span className="font-mono bg-primary text-primary-foreground px-2 py-1 rounded font-bold" data-testid="text-thread-number">
              #OP
            </span>
            <span className="text-muted-foreground font-mono bg-muted px-1.5 py-0.5 rounded">
              {formatTimeAgo(thread.timestamp)}
            </span>
          </div>
        </div>

        {thread.imageUrl && (
          <div className="mb-4">
            <img 
              src={thread.imageUrl} 
              alt="" 
              className="max-w-full max-h-96 rounded-md"
            />
          </div>
        )}

        <p className="text-sm whitespace-pre-wrap" data-testid="text-thread-content">
          {thread.content}
        </p>
      </Card>

      <div className="space-y-3">
        <h2 className="text-lg font-semibold">
          {thread.replies.length} {thread.replies.length === 1 ? 'Respuesta' : 'Respuestas'}
        </h2>
        {thread.replies.map((reply, index) => (
          <ReplyCard key={reply.id} reply={reply} number={index + 1} />
        ))}
      </div>

      <Card className="p-4">
        <h3 className="text-base font-semibold mb-3">Responder al hilo</h3>
        <ReplyForm threadId={thread.id} onSubmit={onReply} />
      </Card>
    </div>
  );
}
