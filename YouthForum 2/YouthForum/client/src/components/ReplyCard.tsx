import { Card } from "@/components/ui/card";

export interface Reply {
  id: string;
  content: string;
  imageUrl?: string;
  timestamp: Date;
}

interface ReplyCardProps {
  reply: Reply;
  number: number;
}

function formatTimeAgo(date: Date): string {
  const now = new Date();
  const diffInSeconds = Math.floor((now.getTime() - date.getTime()) / 1000);
  
  if (diffInSeconds < 60) return `hace ${diffInSeconds}s`;
  if (diffInSeconds < 3600) return `hace ${Math.floor(diffInSeconds / 60)}m`;
  if (diffInSeconds < 86400) return `hace ${Math.floor(diffInSeconds / 3600)}h`;
  return `hace ${Math.floor(diffInSeconds / 86400)}d`;
}

export default function ReplyCard({ reply, number }: ReplyCardProps) {
  return (
    <Card className="ml-4 border-l-4 border-l-primary/50 bg-card/80" data-testid={`card-reply-${reply.id}`}>
      <div className="p-3">
        <div className="flex items-center gap-2 mb-2 text-xs">
          <span className="font-bold text-primary">Anónimo</span>
          <span className="font-mono bg-primary/20 text-primary px-1.5 py-0.5 rounded font-bold" data-testid={`text-reply-number-${reply.id}`}>
            #{number}
          </span>
          <span className="text-muted-foreground font-mono bg-muted px-1.5 py-0.5 rounded">
            {formatTimeAgo(reply.timestamp)}
          </span>
        </div>
        
        {reply.imageUrl && (
          <div className="mb-3">
            <img 
              src={reply.imageUrl} 
              alt="" 
              className="max-w-full max-h-96 rounded-md"
            />
          </div>
        )}
        
        <p className="text-sm whitespace-pre-wrap" data-testid={`text-reply-content-${reply.id}`}>
          {reply.content}
        </p>
      </div>
    </Card>
  );
}
