import { Card } from "@/components/ui/card";
import { MessageSquare, Image as ImageIcon } from "lucide-react";
import { Link } from "wouter";

export interface Thread {
  id: string;
  boardCode: string;
  title: string;
  content: string;
  imageUrl?: string;
  replyCount: number;
  timestamp: Date;
}

interface ThreadCardProps {
  thread: Thread;
}

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return `hace ${diffInSeconds}s`;
  if (diffInSeconds < 3600) return `hace ${Math.floor(diffInSeconds / 60)}m`;
  if (diffInSeconds < 86400) return `hace ${Math.floor(diffInSeconds / 3600)}h`;
  return `hace ${Math.floor(diffInSeconds / 86400)}d`;
}

export default function ThreadCard({ thread }: ThreadCardProps) {
  const preview = thread.content.slice(0, 150) + (thread.content.length > 150 ? '...' : '');

  return (
    <Link href={`/board/${thread.boardCode}/thread/${thread.id}`}>
      <Card className="p-3 hover-elevate cursor-pointer border-l-4 border-l-primary/40" data-testid={`card-thread-${thread.id}`}>
        <div className="flex gap-3">
          {thread.imageUrl && (
            <div className="flex-shrink-0 w-15 h-15 bg-muted rounded-sm overflow-hidden border-2 border-primary/20">
              <img 
                src={thread.imageUrl} 
                alt="" 
                className="w-full h-full object-cover"
              />
            </div>
          )}
          {!thread.imageUrl && (
            <div className="flex-shrink-0 w-15 h-15 bg-muted rounded-sm flex items-center justify-center border-2 border-border">
              <ImageIcon className="h-6 w-6 text-muted-foreground" />
            </div>
          )}
          
          <div className="flex-1 min-w-0">
            <h3 className="font-bold text-base mb-1 truncate text-primary" data-testid={`text-thread-title-${thread.id}`}>
              {thread.title}
            </h3>
            <p className="text-sm text-muted-foreground line-clamp-2 mb-2">
              {preview}
            </p>
            <div className="flex items-center gap-3 text-xs text-muted-foreground">
              <span className="font-mono bg-muted px-1.5 py-0.5 rounded" data-testid={`text-thread-time-${thread.id}`}>
                {formatTimeAgo(thread.timestamp)}
              </span>
              <div className="flex items-center gap-1 bg-primary/10 text-primary px-1.5 py-0.5 rounded font-semibold">
                <MessageSquare className="h-3.5 w-3.5" />
                <span data-testid={`text-thread-replies-${thread.id}`}>{thread.replyCount}</span>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </Link>
  );
}
