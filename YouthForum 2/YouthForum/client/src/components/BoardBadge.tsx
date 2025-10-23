import { Badge } from "@/components/ui/badge";

interface BoardBadgeProps {
  code: string;
  className?: string;
}

export default function BoardBadge({ code, className }: BoardBadgeProps) {
  return (
    <Badge variant="outline" className={`font-mono font-bold ${className}`}>
      /{code}/
    </Badge>
  );
}
